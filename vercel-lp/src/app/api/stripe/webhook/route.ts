import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { product, shippingFee, yen } from "@/lib/reserve";
import { sheetConfigured, sheetPaid } from "@/lib/sheet";

// Stripe の決済完了（Payment Link）を受けて、台帳の行を「入金済み」にし、
// 自分への通知とお客さんへの確認メールを送る（カード・PayPay の注文メールはここで初めて出る）。
// 署名は STRIPE_WEBHOOK_SECRET（whsec_…）で確かめる。SDK は入れず、公式の手順どおり HMAC を自前で計算する。

const TOLERANCE_SEC = 300;

function verify(payload: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(
    header.split(",").map((kv) => {
      const [k, ...v] = kv.split("=");
      return [k, v.join("=")];
    }),
  );
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > TOLERANCE_SEC) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex");
  const signatures = header
    .split(",")
    .filter((kv) => kv.startsWith("v1="))
    .map((kv) => kv.slice(3));
  return signatures.some((sig) => {
    const a = Buffer.from(sig, "hex");
    const b = Buffer.from(expected, "hex");
    return a.length === b.length && timingSafeEqual(a, b);
  });
}

type Address = { line1?: string | null; line2?: string | null; city?: string | null; state?: string | null; postal_code?: string | null; country?: string | null };
type Session = {
  id: string;
  client_reference_id?: string | null;
  amount_total?: number | null;
  payment_status?: string;
  locale?: string | null;
  customer_details?: { email?: string | null; name?: string | null } | null;
  shipping_details?: { name?: string | null; address?: Address | null } | null;
  collected_information?: { shipping_details?: { name?: string | null; address?: Address | null } | null } | null;
};

function formatAddress(s: Session) {
  const ship = s.collected_information?.shipping_details ?? s.shipping_details;
  const a = ship?.address;
  if (!a) return "";
  return [a.postal_code ? `〒${a.postal_code}` : "", a.state, a.city, a.line1, a.line2, ship?.name ? `（${ship.name}）` : ""]
    .filter(Boolean)
    .join(" ");
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ message: "not configured" }, { status: 503 });

  const payload = await request.text();
  if (!verify(payload, request.headers.get("stripe-signature"), secret)) {
    return NextResponse.json({ message: "bad signature" }, { status: 400 });
  }

  const event = JSON.parse(payload) as { type: string; data: { object: Session } };
  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
    return NextResponse.json({ received: true });
  }
  const s = event.data.object;
  if (s.payment_status !== "paid") return NextResponse.json({ received: true });

  const amount = s.amount_total ?? 0; // JPY は小数なし
  const qty = Math.round(amount / product.price);
  const id = s.client_reference_id ?? null;
  const email = s.customer_details?.email ?? "";
  const name = s.customer_details?.name ?? s.collected_information?.shipping_details?.name ?? "";
  const address = formatAddress(s);

  if (sheetConfigured()) {
    const result = await sheetPaid({ id, sessionId: s.id, qty, amount, email, name, address }).catch((error) => {
      console.error("[stripe-webhook] sheet", error);
      return { ok: false, error: "network" } as { ok: boolean; error?: string; duplicate?: boolean };
    });
    // 台帳に書けなければ 500 を返して Stripe に再送させる
    if (!result.ok) return NextResponse.json({ message: "sheet failed" }, { status: 500 });
    // 同じ決済の再送。メールは最初の1回で送っている
    if (result.duplicate) return NextResponse.json({ received: true });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.RESERVE_NOTIFY_EMAIL;
  if (!key || !from) return NextResponse.json({ received: true });
  const resend = new Resend(key);

  // 発送用の決済リンクだけが住所を聞く。住所があれば発送、なければ手渡し
  const ship = !!address;
  const shipping = ship ? shippingFee("ship", qty) : 0;
  const bottles = Math.round((amount - shipping) / product.price) || qty;

  // 1) 自分への通知（落ちても決済の記録は台帳と Stripe にある）
  if (to) {
    const r = await resend.emails.send({
      from,
      to,
      replyTo: email || undefined,
      subject: `[注文・入金済み] ${id ?? "注文番号なし"} ${name} ${bottles}本 ${yen(amount)}`,
      text: [
        `注文番号: ${id ?? "なし（決済リンクから直接）"}`,
        `お名前: ${name}`,
        `メール: ${email}`,
        `本数: ${bottles}本`,
        `金額: ${yen(amount)}`,
        `受け取り: ${ship ? "発送" : "手渡し（東京都内）"}`,
        ...(address ? [`発送先: ${address}`] : []),
        `お支払い: カード・PayPay（決済済み）`,
        `Stripe: ${s.id}`,
        "",
        "台帳で受け取り方法とメモを確かめてください。お客さんには確認メールを送っています。",
      ].join("\n"),
    });
    if (r.error) console.error("[stripe-webhook] notify", r.error);
  }

  // 2) お客さんへの確認メール。支払いが済んだこの時に、初めて送る
  if (email) {
    const en = (s.locale ?? "").startsWith("en");
    const text = en
      ? [
          `Dear ${name || "customer"},`,
          "",
          `Your Olive1 order is confirmed and paid.${id ? ` Your order number is ${id}.` : ""}`,
          "",
          `Product: ${product.name} ${product.size} (bottled ${product.bottlingDateEn})`,
          `Bottles: ${bottles}`,
          ...(shipping ? [`Shipping: ${yen(shipping)} (flat rate within Japan)`] : []),
          `Total paid: ${yen(amount)} (tax included)`,
          `Collection: ${ship ? "Shipping" : "Hand delivery (Tokyo)"}`,
          ...(address ? [`Shipping address: ${address}`] : []),
          "",
          ship ? `${product.shipWindowEn}.` : `${product.eventWindowEn}.`,
          "",
          `Cancellations and returns for your own reasons are not accepted after payment. If a bottle arrives broken or faulty, email within ${product.claimDays} days of ${ship ? "arrival" : "receiving it"} and it is replaced or refunded.`,
          "Legal notice: https://olive.kando1.com/en/legal",
          "",
          "Olive1",
          "https://olive.kando1.com/en",
        ]
      : [
          `${name || "お客"} 様`,
          "",
          `Olive1のご注文を受け付けました。お支払いも確認できています。${id ? `注文番号は ${id} です。` : ""}`,
          "",
          `商品: ${product.name} ${product.size}（瓶詰め ${product.bottlingDate}）`,
          `本数: ${bottles}本`,
          ...(shipping ? [`送料: ${yen(shipping)}（全国一律）`] : []),
          `お支払い済みの金額: ${yen(amount)}（税込）`,
          `受け取り: ${ship ? "発送" : "手渡し（東京都内）"}`,
          ...(address ? [`発送先: ${address}`] : []),
          "",
          ship ? `${product.shipWindow}。` : `${product.eventWindow}。`,
          "",
          `ご入金のあとは、お客様のご都合によるキャンセル・返品はお受けできません。破損や品質の不良があった場合は、${ship ? "到着" : "受け取り"}から${product.claimDays}日以内にご連絡ください。交換または返金をします。`,
          "特定商取引法に基づく表記: https://olive.kando1.com/legal",
          "",
          "Olive1",
          "https://olive.kando1.com",
        ];
    const c = await resend.emails.send({
      from,
      to: email,
      replyTo: to || undefined,
      subject: en
        ? `Olive1: your order is confirmed${id ? ` (${id})` : ""}`
        : `Olive1 ご注文を受け付けました${id ? `（${id}）` : ""}`,
      text: text.join("\n"),
    });
    if (c.error) console.error("[stripe-webhook] confirm", c.error);
  }

  return NextResponse.json({ received: true });
}
