import Image from "next/image";

// 4:5 の角丸の枠（.bottle-card / .fb-media）いっぱいに敷く写真（2026-12-20 撮影）。
// bread＝油をかけたパンの皿（6000×4000 の写真から 1600×2000）
// avocado＝油をかけたアボカドとモッツァレラの皿（4K 動画のコマから 1600×2000）
// bottle＝ラベルを貼った瓶とパンの皿（714×893。元の写真が小さい）
// 2026-12-21 まで使っていた切り抜きの瓶は public/images/brand/bottle_photo.png に残している。

const files = {
  bread: "/images/brand/plate_bread.jpg",
  avocado: "/images/brand/plate_avocado.jpg",
  bottle: "/images/brand/bottle_with_bread.jpg",
} as const;

type Props = { alt: string; sizes?: string; priority?: boolean; photo?: keyof typeof files };

export function Bottle({ alt, sizes = "(max-width: 860px) 90vw, 450px", priority = false, photo = "bread" }: Props) {
  return (
    <figure className="bottle">
      <Image src={files[photo]} alt={alt} fill sizes={sizes} priority={priority} />
    </figure>
  );
}
