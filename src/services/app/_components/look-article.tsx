"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { StorefrontView } from "@/lib/storefront";
import { shadeHref } from "@/services/app/state/shop";
import { ShadeName, Swatch } from "./swatch";

type Look = StorefrontView["looks"][number];

/** 룩에 쓴 호수. 정하지 않았으면 첫 호수. */
export const lookShade = (look: Look, product: Look["products"][number]) =>
  product.detail.shades.find(
    (shade) => shade.name === look.shades[product.id],
  ) ?? product.detail.shades[0];

export function LookArticle({
  look,
  hideId,
}: {
  look: Look;
  /** 지금 보고 있는 상품은 목록에서 뺀다. */
  hideId?: string;
}) {
  return (
    <article className="rt-look">
      <img
        src={look.image.url}
        width={look.image.width}
        height={look.image.height}
        alt={look.title + " 메이크업"}
        loading="lazy"
      />
      <div>
        <h2>{look.title}</h2>
        {look.products
          .filter((product) => product.id !== hideId)
          .map((product) => {
            const shade = lookShade(look, product);
            return (
              <Link key={product.id} href={shadeHref(product.id, shade?.name)}>
                {shade && <Swatch shade={shade} />}
                <span>
                  <b>{product.name}</b>
                  {shade && (
                    <small>
                      <ShadeName name={shade.name} />
                    </small>
                  )}
                </span>
                <strong>{product.priceLabel}</strong>
                <ChevronRight />
              </Link>
            );
          })}
      </div>
    </article>
  );
}
