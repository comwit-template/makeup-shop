import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, expect, it, vi } from "vitest";
import type { StorefrontView } from "@/lib/storefront";
import { sampleData } from "@/lib/sample-shop";

const empty: StorefrontView = {
  name: "Shop",
  banners: [],
  sections: [],
  looks: [],
  categories: [],
  announcements: [],
  menus: {
    events: false,
    articles: false,
    notices: false,
    faqs: false,
    coupons: false,
  },
};
const state = vi.hoisted(() => ({
  home: null as unknown,
  products: [] as unknown[],
  failed: false,
}));
const show = (home: Partial<StorefrontView>) => {
  state.home = { ...empty, ...home };
};
vi.mock("@/services/app/state/catalog", () => ({
  useCatalog: (select: (state: unknown) => unknown) => {
    const home = { data: state.home };
    return select({
      home: {
        ...home,
        suspend: () => {
          if (state.failed) throw new Error("offline");
          return home;
        },
        load: () => home,
      },
      list: { suspend: () => ({ data: { items: state.products } }) },
      categories: { suspend: () => ({ data: sampleData.categories }) },
    });
  },
}));
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({}),
}));
vi.mock("@/services/app/state/cart", () => ({
  useCart: () => ({ cart: { data: null }, actions: {}, busy: false }),
}));
vi.mock("@/services/app/state/user", () => ({ useUser: () => null }));
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { HomeContent } from "@/services/app/page/home/content";
import { ShopHeader } from "@/services/app/page/layout/shop-header";

beforeEach(() => {
  show({});
  state.products = [];
  state.failed = false;
});
const home = () => renderToStaticMarkup(createElement(HomeContent));
const header = () => renderToStaticMarkup(createElement(ShopHeader));

it("puts administrator banners before the real shopping content and omits the banner container when absent", () => {
  const banner = {
    image: { url: "/test-banner.webp", width: 1200, height: 600 },
    alt: "Registered banner",
    href: "/products",
    enabled: true,
  };
  const categories = [
    { id: "category", name: "Registered category", slug: "category" },
  ];
  show({
    banners: [banner],
    categories,
    sections: [{ type: "banners" }, { type: "categories" }],
  });
  const html = home();
  expect(html.indexOf('aria-label="스토어 배너"')).toBeLessThan(
    html.indexOf('aria-label="상품 카테고리"'),
  );
  expect(html).toContain('alt="Registered banner"');
  expect(html).toContain('href="/products"');
  // 문구가 없는 배너는 사진 전체가 링크다.
  expect(html).not.toContain("rt-hero-copy");
  show({
    banners: [{ ...banner, title: "Winter" }],
    sections: [{ type: "banners" }],
  });
  expect(home()).toMatch(/rt-hero-copy.*<h2>Winter<\/h2>/);
  show({ categories, sections: [{ type: "categories" }] });
  expect(home()).not.toContain("rt-hero");
});

it("draws the sample home in today's order with events and the magazine below it", () => {
  state.home = sampleData.home;
  state.products = sampleData.products;
  const html = home();
  const order = [
    "스토어 배너",
    "컬러로 고르기",
    "들장미 뺨",
    "입술부터 고른다면",
    "섀도부터 글리터까지",
    "블러셔와 하이라이터",
    "모든 호수",
    ">이벤트<",
    ">매거진<",
    "사업자등록번호",
  ].map((text) => html.indexOf(text));
  expect(order).not.toContain(-1);
  expect(order).toEqual([...order].sort((a, b) => a - b));
  expect(html).not.toContain(">리뷰<");
});

it("leaves no strip, menu, section or footer link when a shop has no content", () => {
  const nothing = home() + header();
  for (const text of ["rt-notice", "/events", "/magazine", "/notices", "/faq"])
    expect(nothing).not.toContain(text);
  expect(nothing).toContain("전체 상품");

  show({
    announcements: [{ text: "무료배송", href: "" }],
    menus: { ...empty.menus, events: true },
  });
  const html = home() + header();
  expect(html).toContain("무료배송");
  expect(html).toContain('href="/events"');
  expect(html).not.toContain('href="/magazine"');
});

it("keeps the header and footer usable when the home request fails", () => {
  state.failed = true;
  const html = header() + renderToStaticMarkup(createElement(ShopFooter));
  expect(html).toContain('aria-label="쇼핑 메뉴"');
  for (const { slug } of sampleData.categories)
    expect(html).toContain("/products?category=" + slug);
  expect(html).toContain("사업자등록번호");
  for (const text of ["rt-notice", "/events", "/magazine", "/notices"])
    expect(html).not.toContain(text);
});
