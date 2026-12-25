"use client";
import Link from "next/link";
import { Fragment, Suspense } from "react";
import { ArrowRight } from "lucide-react";
import type { SectionView, StorefrontView } from "@/lib/storefront";
import { shopText as t, storefrontText as text } from "@/lib/ui-text";
import {
  FamilyLinks,
  familiesOf,
  useAllProducts,
} from "@/services/app/_components/color-families";
import { lookShade } from "@/services/app/_components/look-article";
import { ReviewCards } from "@/services/app/_components/review-cards";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import {
  ArticleCards,
  EventCards,
} from "@/services/app/_components/story-cards";
import { Swatch } from "@/services/app/_components/swatch";
import { useCatalog } from "@/services/app/state/catalog";
import { AllShades } from "./all-shades";
import { BannerRail } from "./banner-rail";
import { Collection } from "./collection";

/** 관리자가 정한 순서대로 그린다. 켜져 있고 내용이 있는 구역만 온다. */
export function HomeContent() {
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home) return null;
  const { sections, looks } = home;
  const isProducts = ({ type }: SectionView) => type === "products";
  const firstProducts = sections.findIndex(isProducts);
  const lastProducts = sections.findLastIndex(isProducts);
  const categories = sections.findIndex(({ type }) => type === "categories");
  return (
    <main>
      <h1 className="sr-only">{home.name}</h1>
      {sections.map((section, index) => (
        <Fragment key={index}>
          {/* 첫 번째 룩은 「컬러로 고르기」 바로 아래, 그 구역을 껐으면 첫 진열 위에 둔다. */}
          {categories < 0 && index === firstProducts && looks[0] && (
            <LookTeaser look={looks[0]} />
          )}
          <Section
            section={section}
            home={home}
            first={index === firstProducts}
          />
          {index === categories && looks[0] && <LookTeaser look={looks[0]} />}
          {index === lastProducts && (
            <Suspense>
              <AllShades />
            </Suspense>
          )}
        </Fragment>
      ))}
      <ShopFooter />
    </main>
  );
}

function Section({
  section,
  home,
  first,
}: {
  section: SectionView;
  home: StorefrontView;
  first: boolean;
}) {
  if (section.type === "banners") return <BannerRail banners={home.banners} />;
  if (section.type === "categories")
    return (
      <Suspense
        fallback={
          <section className="rt-section rt-wrap">
            <h2>{t.byColor}</h2>
            <div className="rt-families" />
          </section>
        }
      >
        <ByColor categories={home.categories} />
      </Suspense>
    );
  if (section.type === "products")
    return (
      <Collection
        rail={first}
        categories={home.categories}
        collection={{
          ...section,
          title: section.title || text.newArrivals,
        }}
      />
    );
  if (section.type === "events")
    return (
      <section className="rt-section rt-wrap">
        <Heading title={section.title || "이벤트"} href="/events" />
        <EventCards events={section.events} />
      </section>
    );
  if (section.type === "articles")
    return (
      <section className="rt-section rt-wrap">
        <Heading title={section.title || "매거진"} href="/magazine" />
        <ArticleCards articles={section.articles} />
      </section>
    );
  return (
    <section className="rt-section rt-wrap">
      <h2>{section.title || "리뷰"}</h2>
      <ReviewCards reviews={section.reviews} />
    </section>
  );
}

/** 색 계열로 고르기. 호수를 등록하기 전인 가게에서는 카테고리를 보여 준다. */
function ByColor({ categories }: Pick<StorefrontView, "categories">) {
  const products = useAllProducts();
  return familiesOf(products).length > 2 ? (
    <section className="rt-section rt-wrap">
      <h2>{t.byColor}</h2>
      <FamilyLinks />
    </section>
  ) : (
    <nav className="rt-pills rt-wrap" aria-label={text.categories}>
      {categories.map((category) => (
        <Link key={category.id} href={"/products?category=" + category.slug}>
          {category.name}
        </Link>
      ))}
    </nav>
  );
}

function Heading({ title, href }: { title: string; href: string }) {
  return (
    <div className="rt-heading">
      <h2>{title}</h2>
      <Link href={href} aria-label={title + " 모두 보기"}>
        모두 보기
        <ArrowRight />
      </Link>
    </div>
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
