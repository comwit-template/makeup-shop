"use client";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { StorefrontView } from "@/lib/storefront";
import { shopText as t } from "@/lib/ui-text";
import { FamilyLinks } from "@/services/app/_components/color-families";
import { lookShade } from "@/services/app/_components/look-article";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { Swatch } from "@/services/app/_components/swatch";
import { useCatalog } from "@/services/app/state/catalog";
import { AllShades } from "./all-shades";
import { BannerRail } from "./banner-rail";
import { Collection } from "./collection";

export function HomeContent({ newArrivals }: { newArrivals: ReactNode }) {
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home) return null;
  const [first, ...rest] = home.collections;
  const [look] = home.looks;
  return (
    <main>
      <h1 className="sr-only">{home.name}</h1>
      {home.banners.length > 0 && <BannerRail banners={home.banners} />}
      {first ? (
        <section className="rt-section rt-wrap">
          <h2>{t.byColor}</h2>
          <Suspense fallback={<div className="rt-families" />}>
            <FamilyLinks />
          </Suspense>
        </section>
      ) : (
        <nav className="rt-pills rt-wrap" aria-label="상품 카테고리">
          {home.categories.map((category) => (
            <Link
              key={category.id}
              href={"/products?category=" + category.slug}
            >
              {category.name}
            </Link>
          ))}
        </nav>
      )}
      {look && <LookTeaser look={look} />}
      {first ? (
        <Collection rail collection={first} categories={home.categories} />
      ) : (
        newArrivals
      )}
      {rest.map((collection, index) => (
        <Collection
          key={collection.title + index}
          collection={collection}
          categories={home.categories}
        />
      ))}
      {first && (
        <Suspense>
          <AllShades />
        </Suspense>
      )}
      <ShopFooter />
    </main>
  );
}

/** 첫 번째 메이크업 룩을 홈 가운데에 보여 준다. */
function LookTeaser({ look }: { look: StorefrontView["looks"][number] }) {
  return (
    <section className="rt-wrap">
      <Link href="/looks" className="rt-teaser">
        <div>
          <h2>{look.title}</h2>
          <ul>
            {look.products.map((product) => {
              const shade = lookShade(look, product);
              return (
                <li key={product.id}>
                  {shade && <Swatch shade={shade} />}
                  {product.name}
                </li>
              );
            })}
          </ul>
          <span className="rt-primary">
            {t.lookbook} 보기
            <ArrowRight />
          </span>
        </div>
        <img
          src={look.image.url}
          width={look.image.width}
          height={look.image.height}
          alt=""
          loading="lazy"
        />
      </Link>
    </section>
  );
}
