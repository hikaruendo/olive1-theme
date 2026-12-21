import Image from "next/image";

// ラベルを貼った瓶と、油をかけた皿の写真（2026-12-20 撮影）。4:5 に切ってあり、角丸の枠いっぱいに敷く。
// bread＝パンの皿（714×893）、avocado＝アボカドとモッツァレラの皿（864×1080）。
// 2026-12-21 まで使っていた切り抜きの瓶は public/images/brand/bottle_photo.png に残している。

type Props = { alt: string; sizes?: string; priority?: boolean; photo?: "bread" | "avocado" };

export function Bottle({ alt, sizes = "(max-width: 860px) 90vw, 450px", priority = false, photo = "bread" }: Props) {
  return (
    <figure className="bottle">
      <Image src={`/images/brand/bottle_${photo}.jpg`} alt={alt} fill sizes={sizes} priority={priority} />
    </figure>
  );
}
