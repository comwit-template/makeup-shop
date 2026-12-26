"use client";
import { useState } from "react";
import type { ProductView, Shade } from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import { ShadeName, Swatch } from "@/services/app/_components/swatch";
import { shadePhoto } from "@/services/app/state/shop";

/** 두 호수를 같은 얼굴에 바른 사진으로 나란히 본다. 사진을 눌러 바꿀 쪽을 정하고 아래에서 색을 고른다. */
export function Compare({
  product,
  shade,
}: {
  product: ProductView;
  shade: Shade | undefined;
}) {
  const { shades } = product.detail;
  const start = Math.max(0, shades.indexOf(shade!));
  const [pair, setPair] = useState([start, (start + 1) % shades.length]);
  const [side, setSide] = useState(1);
  if (shades.length < 2) return null;
  return (
    <section className="rt-compare rt-wrap" id="compare">
      <h2>두 색을 나란히</h2>
      <p className="mt-2 text-sm text-soft-foreground">
        여기서 색을 바꿔도 구매할 호수는 바뀌지 않아요.
      </p>
      <div>
        {pair.map((index, position) => {
          const item = shades[index];
          const image = shadePhoto(product, item);
          return (
            <Button
              key={position}
              variant="plain"
              size="none"
              aria-pressed={side === position}
              aria-label={`${position ? "오른쪽" : "왼쪽"} ${item.name}`}
              onClick={() => setSide(position)}
            >
              {image && (
                <img
                  src={image.url}
                  width={image.width}
                  height={image.height}
                  alt={`${product.name} ${item.name}`}
                  loading="lazy"
                />
              )}
              <span>
                <ShadeName name={item.name} />
              </span>
            </Button>
          );
        })}
      </div>
      {shades.length > 2 && (
        <div role="group" aria-label="비교할 호수">
          {shades.map((item, index) => (
            <Button
              key={item.name}
              variant="plain"
              size="none"
              aria-label={item.name}
              aria-pressed={pair.includes(index)}
              onClick={() => {
                // 반대쪽에 이미 있는 색을 고르면 두 쪽을 맞바꾼다.
                if (pair[1 - side] === index) setPair([pair[1], pair[0]]);
                else setPair(pair.map((old, i) => (i === side ? index : old)));
              }}
            >
              <Swatch shade={item} />
            </Button>
          ))}
        </div>
      )}
    </section>
  );
}
