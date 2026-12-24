"use client";
import Link from "next/link";
import { useState } from "react";
import type { ProductView, Shade } from "@/lib/commerce";
import { shopText as t } from "@/lib/ui-text";
import { useAllProducts } from "@/services/app/_components/color-families";
import { ShadeName, Swatch } from "@/services/app/_components/swatch";
import { shadeHref } from "@/services/app/state/shop";

type Entry = { product: ProductView; shade: Shade };

/** 붉은 색을 가운데 두고 보랏빛, 붉은빛, 살굿빛, 갈색으로 이어지게 놓는 자리. */
function tone(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const max = Math.max(r, g, b);
  const range = max - Math.min(r, g, b);
  if (range < 24) return 200;
  const hue =
    max === r
      ? ((g - b) / range) * 60
      : max === g
        ? 120 + ((b - r) / range) * 60
        : 240 + ((r - g) / range) * 60;
  return hue > 180 ? hue - 360 : hue;
}

/** 파는 호수를 색 순서로 모두 늘어놓는다. 누르면 그 호수가 골라진 상세로 간다. */
export function AllShades() {
  const shades = useAllProducts()
    .flatMap((product): Entry[] =>
      product.detail.shades.map((shade) => ({ product, shade })),
    )
    .sort((a, b) => tone(a.shade.hex) - tone(b.shade.hex));
  const [shown, setShown] = useState<Entry | undefined>();
  if (shades.length < 12) return null;
  const entry = shown ?? shades[0];
  return (
    <section className="rt-shades">
      <div className="rt-wrap">
        <h2>
          {t.allShades} <span>{shades.length}</span>
        </h2>
        <p aria-hidden>
          <ShadeName name={entry.shade.name} />
          <small>{entry.product.name}</small>
        </p>
        <ul>
          {shades.map((item) => (
            <li key={item.product.id + item.shade.name}>
              <Link
                href={shadeHref(item.product.id, item.shade.name)}
                aria-label={`${item.product.name} ${item.shade.name}`}
                onPointerEnter={() => setShown(item)}
                onFocus={() => setShown(item)}
              >
                <Swatch shade={item.shade} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
