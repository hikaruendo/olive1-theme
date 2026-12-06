import Image from "next/image";

// ラベルを貼った瓶の写真（実物を撮って、瓶だけを切り抜いたもの・背景は透明）。
// 元の写真は 608×1600。切り抜き感を消すため、縁を黄色の線と光でイラストっぽく囲んでいる（2026-12-06）。大きさは globals.css の .bottle（高さ）で決める。

type Props = { alt: string; sizes?: string; priority?: boolean };

export function Bottle({ alt, sizes = "160px", priority = false }: Props) {
  return (
    <figure className="bottle">
      <Image src="/images/brand/bottle_photo.png" alt={alt} fill sizes={sizes} priority={priority} />
    </figure>
  );
}
