import Image from "next/image";

// ラベルを貼った瓶の写真（2026-12-20 の撮影。パンとアボカドの皿の間に立てた瓶を、4:5 に切り出したもの・720×900）。
// 4:5 の枠（.bottle-card / .fb-media）いっぱいに敷く。大きさは枠の側で決める。

type Props = { alt: string; sizes?: string; priority?: boolean };

export function Bottle({ alt, sizes = "(max-width: 860px) 90vw, 450px", priority = false }: Props) {
  return (
    <figure className="bottle">
      <Image src="/images/brand/bottle_scene.jpg" alt={alt} fill sizes={sizes} priority={priority} />
    </figure>
  );
}
