import type { Lang } from "@/lib/i18n";

// トップページの文言。日本語が原文。英語は直訳にせず、同じ事実を同じ順で言う。
const ja = {
  meta: {
    title: "Olive1 | 小豆島の国産エクストラバージンオリーブオイル Hikaru's Olive",
    description:
      "小豆島で摘んで搾った、今年の国産エキストラバージンオリーブオイル。自分で飲んで選び、酸度と過酸化物価を測って載せています。36本を販売中。",
    ogTitle: "Olive1 | 小豆島の国産エクストラバージンオリーブオイル Hikaru's Olive",
    ogDescription: "小豆島で摘んで搾った、今年の国産エキストラバージンオリーブオイル。36本を販売中。",
  },
  topbar: { lead: "販売中 ─ ", strong: "Hikaru's Olive 36本", rest: "。小豆島で手摘みした、今年の国産オリーブオイル。" },
  hero: {
    eng: "Shodoshima · 2026",
    h1a: "今年の小豆島の油、",
    h1hl: "36",
    h1b: "本。",
    lead: "エクストラバージンオリーブオイル（EVOO）は、オリーブの果汁です。搾った瞬間から変わっていく、生鮮に近い食べもの。開けた日からは空気にふれて、香りが少しずつ重くなっていきます。目安は、開けてから2ヶ月。だから、2ヶ月で使い切れる量にしました。今年の搾りたてを、小豆島から。",
    ctaPrimary: "予約ページを見る",
    ctaGhost: "旅を見る",
    chips: ["自分で飲んで選んだ油だけ", "酸度と過酸化物価を測る", "工房から直接お届け"],
    imgAlt: "小豆島のオリーブの丘から見た海と町",
    badgePrefix: "📍 ",
    badgePlace: "小豆島",
  },
  promise: {
    label: "Why Olive1",
    title: "3つの約束",
    items: [
      {
        num: "01",
        title: "自分で飲んで、選んだ油だけ",
        body: "飲んでいない油は売りません。今年の一本は、小豆島で収穫と搾油に加わり、瓶に詰める前に自分で飲んで決めました。",
        points: ["収穫と搾油の現場にいた", "飲んでから決める"],
      },
      {
        num: "02",
        title: "数値を測る",
        body: "酸度 0.10%、過酸化物価 7.9 meq/kg。測った数字を、エクストラバージンの基準と並べて載せます。",
        points: ["酸度と過酸化物価を公開", "基準と並べて見せる"],
      },
      {
        num: "03",
        title: "劣化を避ける",
        body: "工房で瓶に詰めた油をそのままお届けすることで、流通による劣化を防ぎます。",
        points: ["工房から、直接あなたへ", "搾った年のうちに届く"],
      },
    ],
  },
  transparency: {
    label: "Transparency ／ 品質の見方",
    title: "ラベルで選べるように",
    lead: "香りの印象だけでなく、測った数字も判断材料として載せます。ポリフェノールは、喉のピリッとした辛みや苦みのもとです。",
    acidityNote: "酸度（基準は0.8%以下）",
    peroxideNote: "過酸化物価（基準は20以下）",
    discAria: "公開している項目",
    disclosure: ["酸度", "過酸化物価", "測った道具", "産地", "搾った年月", "瓶詰め日"],
    note: "※小豆島の工房の測定器（CDR MiniFood）で測った数字です。",
    more: "品質の見方をもっと読む",
    coaAlt: "エクストラバージンオリーブオイルの検査分析書（CoA）の例。酸度やUV値を記載",
    coaCaption: "検査分析書（CoA）の例。仕入れ判断に使っている実物です。",
  },
  oils: {
    label: "The First Bottle ／ 今年の一本",
    title: "最初の一本は小豆島から",
    note: "1本 105g、税込5,000円。予約ページで販売しています。",
    imgAlt: "ラベルを貼った Hikaru's Olive の瓶。首のある濃い緑の角瓶に、黒いキャップ",
    spec: [
      { k: "産地", v: "香川県・小豆島" },
      { k: "収穫", v: "2026年 秋" },
      { k: "搾油", v: "収穫後すぐ、島の工房で" },
      { k: "瓶詰め", v: "2026年11月18日" },
      { k: "容量", v: "105g" },
      { k: "数量", v: "36本" },
      { k: "検査値", v: "酸度 0.10%・過酸化物価 7.9 meq/kg" },
    ],
    body: "今年穫れた実を、島で搾って、そのままお届けします。寝かせません。いいオイルほど、使い切れずに残すのがいちばんもったいない。だから、使い切れる量にしました。1回にティースプーン1杯、食べる直前にたらして、開けてから2ヶ月くらいです。",
    cta: "次の油の知らせを受け取る",
    reserveCta: "予約ページを見る",
  },
  sip: {
    label: "First Sip ／ 確かめ方",
    title: "喉で確かめる",
    body: "エクストラバージンオリーブオイルの状態は、飲んだあと喉に残るピリッとした辛みで見当がつきます。小皿に少し注いで香りをかぎ、口に含んだら「ひっ」と息を吸って香りを確かめ、ゆっくり飲み込む。それだけで、いま家にある一本のことがだいぶ分かります。",
    fine: "やり方はコラムにまとめています。特別な道具はいりません。",
    cta: "喉テストのやり方を読む",
    imgAlt: "テイスティンググラスに注がれたエクストラバージンオリーブオイル",
  },
  journey: {
    label: "The Journey",
    heading: "旅の記録",
    ep2Title: "小豆島",
    ep2Body: "2026年10月から、小豆島のオリーブ農家で。畑で青い実を摘むところから、工房の搾油機を通って搾りたての油になるまでを、ひと続きで見てきました。",
    photos: [
      { src: "/images/harvest-picking.jpg", num: "01", caption: "枝から摘む", alt: "小豆島の畑で、枝についた青いオリーブの実を手で摘む" },
      { src: "/images/harvest-crate.jpg", num: "02", caption: "カゴいっぱいの実", alt: "収穫した青いオリーブの実で満たされたオレンジのカゴ" },
      { src: "/images/mill-malaxer.jpg", num: "03", caption: "搾油機へ", alt: "工房のステンレスの搾油機。中で実のペーストを練る" },
      { src: "/images/fresh-oil-bottle.jpg", num: "04", caption: "搾りたて", alt: "工房で、透明の小瓶に入れた黄緑色のオリーブオイルを、手に持って見せる" },
    ],
    cta: "旅の記録を全部見る（Instagram）",
  },
  club: {
    label: "Olive1 Club",
    h2a: "先に知れる、",
    h2b: "食べるのが好きな人のクラブ。",
    body: "産地を探す旅の続きと、次の油の先行案内をお届けします。まずは一緒に選ぶための、小さな案内所みたいな場所です。",
  },
  journal: {
    label: "Column ／ コラム",
    title: "オリーブオイルのコラム",
    read: "読む →",
    all: "記事一覧へ",
  },
  use: {
    label: "Everyday ／ 使い方",
    title: "和食にもちゃんと合う",
    lead: "卵かけご飯に、ひと回し。火を入れない仕上げに使うと、香りと苦みが料理の輪郭を少しだけ引き上げます。EVOOの苦みや喉に残る辛みは、オレオカンタールなどのフェノール化合物と関係するとされています。",
    meals: ["味噌汁にひと回し", "絹豆腐に塩とEVOO", "トマトに塩とEVOO", "ティースプーン1杯を、食べる直前に", "パスタの仕上げに", "焼き魚にひとたらし"],
    cta: "使い方・レシピを見る",
    imgAlt: "卵かけご飯にエクストラバージンオリーブオイルをひと回しかける",
  },
  voices: {
    label: "Voices ／ お客様の声",
    title: "声は、届いたあとで。",
    body: "まだお届け前なので、ここに載せられる声はありません。実際に使った方の感想は、商品が届いてから、いただいたまま載せます。良かったところも、そうでないところも。",
  },
  faq: {
    label: "FAQ ／ よくある質問",
    title: "買う前の、気になるところ。",
    items: [
      {
        q: "どこで買えますか？",
        a: "このサイトの予約ページで販売しています。全部で36本です。",
        open: true,
      },
      {
        q: "産地には行ったのですか？",
        a: "行きました。2026年6月に畑と搾油所を見学し、10月からは小豆島のオリーブ農家に住み込んで、収穫と搾油に加わっています。見てきたことは、このサイトとInstagramにそのまま出しています。",
      },
      {
        q: "数値は、どうやって測っていますか？",
        a: "小豆島の工房の測定器（CDR MiniFood）で、酸度と過酸化物価を測りました。",
      },
      {
        q: "いつ届きますか？",
        a: "発送してから、2〜3日ほどで届きます。",
      },
      {
        q: "どのくらいの量ですか？",
        a: "1本105gです。1回にティースプーン1杯、ほぼ毎日使って2ヶ月で空になるくらいの量にしました。",
      },
      {
        q: "なぜ2ヶ月なのですか？",
        a: "開けた瞬間から、油は空気にふれて少しずつ変わっていくからです。香りが重くなる前に使い切れるよう、目安を2ヶ月にしました。",
      },
      {
        q: "クラブは解約できますか？",
        a: "はい。メールはいつでも解除できます。",
      },
      {
        q: "価格は？",
        a: "1本105gで、税込5,000円です。国産の搾りたてで数も限られるため、気軽な普段使いの価格ではありません。新茶の初摘みのような、年に一度のものと考えていただくのが近いと思います。",
      },
    ] as { q: string; a: string; open?: boolean }[],
  },
  final: {
    label: "On sale",
    title: "今年の36本、販売しています。",
    cta: "予約ページを見る",
  },
};

const en: typeof ja = {
  meta: {
    title: "Olive1 | Hikaru's Olive, extra virgin olive oil from Shodoshima, Japan",
    description:
      "Extra virgin olive oil from Shodoshima, Japan, picked and pressed this year. Tasted and chosen by me, with acidity and peroxide value measured and published. 36 bottles on sale.",
    ogTitle: "Olive1 | Hikaru's Olive, extra virgin olive oil from Shodoshima, Japan",
    ogDescription: "Extra virgin olive oil from Shodoshima, Japan, picked and pressed this year. 36 bottles on sale.",
  },
  topbar: { lead: "On sale ─ ", strong: "Hikaru's Olive, 36 bottles", rest: ". This year's Japanese olive oil, hand-picked on Shodoshima." },
  hero: {
    eng: "Shodoshima · 2026",
    h1a: "This year's Shodoshima oil, ",
    h1hl: "36",
    h1b: " bottles.",
    lead: "Extra virgin olive oil is olive juice. It starts changing the moment it is pressed, closer to fresh produce than to a pantry staple. Once opened, air gets in and the aroma slowly goes flat. Two months is the mark. So the bottle holds what you can finish in two months. This year's fresh oil, from Shodoshima.",
    ctaPrimary: "See the reservation page",
    ctaGhost: "See the journey",
    chips: ["Only oil I have tasted and chosen", "Acidity and peroxide value measured", "Straight from the mill"],
    imgAlt: "The sea and town seen from an olive hillside on Shodoshima",
    badgePrefix: "📍 ",
    badgePlace: "Shodoshima",
  },
  promise: {
    label: "Why Olive1",
    title: "Three promises",
    items: [
      {
        num: "01",
        title: "Only oil I have tasted and chosen",
        body: "I do not sell oil I have not tasted. For this year's bottle I joined the harvest and the pressing on Shodoshima, and tasted the oil before it went into bottles.",
        points: ["There for the harvest and the pressing", "Tasted before it is chosen"],
      },
      {
        num: "02",
        title: "Measure the numbers",
        body: "Free acidity 0.10%, peroxide value 7.9 meq/kg. The numbers are published next to the limits for extra virgin.",
        points: ["Acidity and peroxide value published", "Shown next to the limits"],
      },
      {
        num: "03",
        title: "Avoid deterioration",
        body: "The oil is bottled at the mill and sent straight to you, which keeps it from deteriorating in distribution.",
        points: ["From the mill, straight to you", "Delivered in the year it was pressed"],
      },
    ],
  },
  transparency: {
    label: "Transparency ／ Reading quality",
    title: "So you can choose from the label",
    lead: "Beyond how it smells, the measured numbers are here too. Polyphenols are what give the peppery catch in the throat and the bitterness.",
    acidityNote: "Free acidity (limit: 0.8%)",
    peroxideNote: "Peroxide value (limit: 20)",
    discAria: "What is published",
    disclosure: ["Free acidity", "Peroxide value", "The reader used", "Origin", "Month pressed", "Bottling date"],
    note: "Measured with the reader at the mill on Shodoshima (CDR MiniFood).",
    more: "Read more on reading quality",
    coaAlt: "A certificate of analysis (CoA) for extra virgin olive oil showing acidity and UV values",
    coaCaption: "A certificate of analysis (CoA). The real document used to decide what to buy.",
  },
  oils: {
    label: "The First Bottle ／ This year's bottle",
    title: "The first bottle comes from Shodoshima",
    note: "105 g a bottle, 5,000 yen with tax. On sale on the reservation page.",
    imgAlt: "A labelled bottle of Hikaru's Olive: a dark green square bottle with a neck and a black cap",
    spec: [
      { k: "Origin", v: "Shodoshima, Kagawa, Japan" },
      { k: "Harvest", v: "Autumn 2026" },
      { k: "Pressing", v: "Right after picking, at the mill on the island" },
      { k: "Bottling", v: "November 18, 2026" },
      { k: "Volume", v: "105 g" },
      { k: "Quantity", v: "36 bottles" },
      { k: "Lab results", v: "Acidity 0.10%, peroxide value 7.9 meq/kg" },
    ],
    body: "This year's olives, pressed on the island and sent to you as they are. No aging. With good oil, the worst outcome is a half-finished bottle going stale. So the bottle is sized to be finished. One teaspoon, added just before eating, lasts about two months.",
    cta: "Hear about the next oil",
    reserveCta: "See the reservation page",
  },
  sip: {
    label: "First Sip ／ How to check",
    title: "Check it in your throat",
    body: "You can tell a lot about an extra virgin olive oil from the peppery catch it leaves in your throat after you swallow. Pour a little into a small dish and smell it. Take a sip, slurp in some air to bring up the aroma, then swallow slowly. That alone tells you a great deal about the bottle in your kitchen right now.",
    fine: "The full method is in the journal. No special tools needed.",
    cta: "Read how to do the throat test",
    imgAlt: "Extra virgin olive oil poured into a tasting glass",
  },
  journey: {
    label: "The Journey",
    heading: "The record",
    ep2Title: "Shodoshima",
    ep2Body: "From October 2026, at an olive farm on Shodoshima. From picking green olives in the grove, through the mill, to fresh oil. One continuous process, seen end to end.",
    photos: [
      { src: "/images/harvest-picking.jpg", num: "01", caption: "Picked from the branch", alt: "Hand-picking green olives from a branch in a Shodoshima grove" },
      { src: "/images/harvest-crate.jpg", num: "02", caption: "A crate full", alt: "An orange crate filled with freshly picked green olives" },
      { src: "/images/mill-malaxer.jpg", num: "03", caption: "Into the mill", alt: "A stainless steel olive mill at the workshop, kneading the paste inside" },
      { src: "/images/fresh-oil-bottle.jpg", num: "04", caption: "Fresh from the press", alt: "A small clear bottle of yellow-green olive oil held up at the mill" },
    ],
    cta: "See the whole record (Instagram)",
  },
  club: {
    label: "Olive1 Club",
    h2a: "A club for people who love to eat,",
    h2b: "and like to hear first.",
    body: "Updates from the search for origins, and early notice of the next oil. For now, a small information desk for choosing together.",
  },
  journal: {
    label: "Journal ／ Reading",
    title: "Notes from a buyer",
    read: "Read →",
    all: "All articles",
  },
  use: {
    label: "Everyday ／ How to use it",
    title: "It belongs on Japanese food too",
    lead: "A swirl over rice with a raw egg. Used raw as a finish, the aroma and bitterness sharpen the edges of a dish just slightly. The bitterness and the catch in the throat are linked to phenolic compounds such as oleocanthal.",
    meals: ["A swirl in miso soup", "Silken tofu with salt and olive oil", "Tomatoes with salt and olive oil", "One teaspoon, just before eating", "To finish pasta", "A few drops on grilled fish"],
    cta: "See uses and recipes",
    imgAlt: "A swirl of extra virgin olive oil over rice with a raw egg",
  },
  voices: {
    label: "Voices ／ From customers",
    title: "Voices come after delivery.",
    body: "Nothing has been delivered yet, so there is nothing to show here. Once the oil arrives, what people say goes up as they said it. The good and the not so good.",
  },
  faq: {
    label: "FAQ",
    title: "Things to know before you buy.",
    items: [
      {
        q: "Where can I buy it?",
        a: "On the reservation page of this site. There are 36 bottles in all.",
        open: true,
      },
      {
        q: "Have you been to the origin?",
        a: "Yes. I visited the groves and the mill in June 2026, and since October I have been living at an olive farm on Shodoshima, taking part in the harvest and pressing. What I saw is on this site and on Instagram as it is.",
      },
      {
        q: "How were the numbers measured?",
        a: "Acidity and peroxide value were measured with the reader at the mill on Shodoshima (CDR MiniFood).",
      },
      {
        q: "When will it arrive?",
        a: "It arrives two or three days after it ships.",
      },
      {
        q: "How much oil is in a bottle?",
        a: "105 g. One teaspoon a day, most days, empties it in about two months.",
      },
      {
        q: "Why two months?",
        a: "Because the oil starts changing the moment it meets air. Two months is the window to finish it before the aroma goes flat.",
      },
      {
        q: "Can I leave the club?",
        a: "Yes. Unsubscribe any time.",
      },
      {
        q: "How much is it?",
        a: "105 g for 5,000 yen with tax. Fresh Japanese oil in a small quantity, so it is not an everyday price. Think of it as a once-a-year thing, like the first tea of spring.",
      },
    ],
  },
  final: {
    label: "On sale",
    title: "This year's 36 bottles are on sale.",
    cta: "See the reservation page",
  },
};

export const home: Record<Lang, typeof ja> = { ja, en };
