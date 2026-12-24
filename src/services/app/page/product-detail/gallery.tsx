"use client";
import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import type { ProductView, Shade } from "@/lib/commerce";
import { thumbBackground } from "@/lib/image";
import { Button } from "@/lib/components/ui/button";
import { Swatch } from "@/services/app/_components/swatch";
import { shadePhoto } from "@/services/app/state/shop";

/** 고른 호수를 바른 가까운 사진과 동그란 발색. */
export function Gallery({
  product,
  shade,
}: {
  product: ProductView;
  shade: Shade | undefined;
}) {
  const image = shadePhoto(product, shade);
  return (
    <div className="rt-closeup">
      {image && (
        <img
          key={image.url}
          src={image.url}
          width={image.width}
          height={image.height}
          alt={shade ? `${product.name} ${shade.name}` : product.name}
          fetchPriority="high"
          style={thumbBackground(image)}
        />
      )}
      {shade && <Swatch shade={shade} />}
      <ShareButton name={product.name} />
    </div>
  );
}

function ShareButton({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    try {
      if (navigator.share)
        await navigator.share({ url: location.href, title: name });
      else {
        await navigator.clipboard.writeText(location.href);
        setCopied(true);
      }
    } catch {
      // 공유 창을 닫은 경우다.
    }
  }
  return (
    <Button
      variant="plain"
      size="none"
      aria-label={copied ? "주소를 복사했어요" : "공유하기"}
      onClick={() => void share()}
    >
      {copied ? <Check /> : <Share2 />}
    </Button>
  );
}
