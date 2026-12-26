import {
  formatMoney,
  formatOptions,
  type CategoryView,
  type ProductView,
} from "@/lib/commerce";
import { shopInfo } from "@/lib/shop-info";
import type { StorefrontView } from "@/lib/storefront";
import type { CatalogAPI } from "@/services/app/api/catalog";
import type { StorefrontAPI } from "@/services/app/api/storefront";
import {
  sampleContentApis,
  sampleCoupons,
  sampleHomeContent,
  sampleNotices,
  sampleReviews,
} from "./content";
import { banners, collections, groups, items, looks } from "./items";

export { sampleCoupons, sampleNotices, sampleReviews };

const photo = (name: string, width: number, height: number) => ({
  url: `/rosytone/${name}.webp`,
  width,
  height,
});
const number = (index: number) => String(index).padStart(2, "0");
const swatch = (id: string, index: number) =>
  photo(`${id}-${number(index)}-swatch`, 320, 320);

const categories: CategoryView[] = groups.map(({ id, name }) => ({
  id,
  slug: id,
  name,
}));

const ON_PACK = "제품 포장에 표시";
/** 화장품 상품정보 제공 고시의 항목. 포장에 적힌 것은 판매하기 전에 주인이 관리자에서 채운다. */
const legalOf = (amount: string, shades: string[]) =>
  [
    ["용량", amount],
    ["색상", shades.join(", ")],
    ["사용기한 또는 개봉 후 사용기간", ON_PACK],
    ["사용방법", "상세 페이지의 바르는 순서 참고"],
    ["화장품제조업자와 책임판매업자", ON_PACK],
    ["제조국", ON_PACK],
    ["전성분", ON_PACK],
    ["기능성 화장품 심사", "해당 없음"],
    ["사용할 때 주의사항", ON_PACK],
    [
      "품질보증기준",
      "공정거래위원회 고시 소비자분쟁해결기준에 따라 보상합니다",
    ],
    ["소비자 상담", shopInfo.phone],
  ].map(([name, value]) => ({ name, value }));

const products: ProductView[] = items.map((item) => {
  const worn = item.shades.map((_, i) =>
    photo(`${item.id}-${number(i + 1)}`, 960, 1200),
  );
  const names = item.shades.map(([name], i) => `${number(i + 1)} ${name}`);
  const [amount, texture, finish] = item.spec;
  return {
    id: item.id,
    slug: item.id,
    name: item.name,
    description: item.text,
    categoryId: item.group,
    status: "active",
    statusLabel: "판매 중",
    images: [...worn, photo(`${item.id}-cut`, 1000, 1000)],
    detail: {
      ...(item.cover && {
        cover: photo(
          `${item.id}-${item.cover}`,
          1000,
          item.cover === "card" ? 1100 : 1000,
        ),
      }),
      facts: [
        { name: "용량", value: amount },
        { name: "제형", value: texture },
        { name: "마무리감", value: finish },
      ],
      shades: item.shades.map(([, family, hex], i) => ({
        name: names[i],
        hex,
        family,
        image: worn[i].url,
        swatch: swatch(item.id, i + 1),
      })),
      scenes: [
        {
          image: photo(`${item.id}-sheet`, 1500, 1000),
          title: item.texture[0],
          text: item.texture[1],
        },
        {
          image: photo(`${item.id}-cut`, 1000, 1000),
          title: item.pack[0],
          text: item.pack[1],
        },
      ],
      steps: {
        image: photo(`${item.id}-steps`, 1600, 800),
        items: [...item.steps],
      },
      legal: legalOf(amount, names),
      notice: "화면 밝기와 피부 톤에 따라 사진과 실제 발색이 다를 수 있습니다.",
    },
    skus: names.map((name, i) => {
      const options = [{ name: "호수", value: name }];
      const stock = item.soldOut?.includes(i + 1) ? 0 : i === 0 ? 24 : 12;
      return {
        id: `${item.id}-${number(i + 1)}`,
        code: `${item.id}-${number(i + 1)}`,
        options,
        optionLabel: formatOptions(options),
        price: item.price,
        priceLabel: formatMoney(item.price),
        onHand: stock,
        reserved: 0,
        available: stock,
        active: true,
      };
    }),
    priceLabel: formatMoney(item.price),
    createdLabel: "",
  };
});
const productById = new Map(products.map((product) => [product.id, product]));
const pick = (ids: readonly string[]) =>
  ids.flatMap((id) => productById.get(id) ?? []);
const wide = (file: string) =>
  file.startsWith("banner") ? photo(file, 1860, 846) : photo(file, 1400, 1120);

/** 이벤트 기간과 띠 안내가 오늘에 맞게 나오도록 부를 때마다 만든다. */
const home = (): StorefrontView => {
  const { sections, ...content } = sampleHomeContent();
  return {
    name: shopInfo.name,
    categories,
    banners: banners.map(({ file, circle: [id, index], ...banner }) => {
      const product = productById.get(id)!;
      const shade = product.detail.shades[index - 1].name;
      return {
        ...banner,
        text: `${product.name} · ${product.priceLabel}`,
        action: `${shade} 보기`,
        href: `/products/${id}?shade=${encodeURIComponent(shade)}`,
        image: wide(file),
        circle: swatch(id, index),
        enabled: true,
      };
    }),
    sections: [
      { type: "banners" },
      { type: "categories" },
      ...collections.map(({ title, ids }) => ({
        type: "products" as const,
        source: "manual" as const,
        title,
        products: pick(ids),
      })),
      ...sections,
    ],
    looks: looks.map(({ title, file, items }) => ({
      title,
      image: wide(file),
      products: pick(items.map(([id]) => id)),
      shades: Object.fromEntries(
        items.map(([id, index]) => [
          id,
          productById.get(id)!.detail.shades[index - 1].name,
        ]),
      ),
    })),
    ...content,
  };
};

/** 테스트, 스토리, `pnpm seed:catalog` 가 함께 쓰는 견본 내용. */
export const sampleData = {
  products,
  categories,
  get home() {
    return home();
  },
};

export const sampleStorefront: StorefrontAPI = {
  find: async () => structuredClone(home()),
};
export const { events: sampleEvents, articles: sampleArticles } =
  sampleContentApis(productById);

const compact = (text: string) =>
  text.normalize("NFC").replaceAll(/\s/g, "").toLowerCase();

export const sampleCatalog: CatalogAPI = {
  find: async (id) => structuredClone(productById.get(id) ?? null),
  categories: async () => structuredClone(categories),
  async findAll(filter, { page, limit }) {
    const search = compact(filter.search);
    const found = products.filter((product) => {
      if (filter.categoryId && product.categoryId !== filter.categoryId)
        return false;
      const category = categories.find((c) => c.id === product.categoryId);
      return compact([product.name, category?.name].join(" ")).includes(search);
    });
    return {
      items: structuredClone(found.slice((page - 1) * limit, page * limit)),
      page,
      limit,
      total: found.length,
      totalPages: Math.ceil(found.length / limit),
    };
  },
};
