import {
  formatMoney,
  formatOptions,
  type CategoryView,
  type ProductView,
} from "@/lib/commerce";
import type { StorefrontView } from "@/lib/storefront";
import type { CatalogAPI } from "@/services/app/api/catalog";
import type { StorefrontAPI } from "@/services/app/api/storefront";
import { banners, collections, groups, items, looks } from "./items";

const photo = (name: string, width: number, height: number) => ({
  url: `/rosytone/${name}.webp`,
  width,
  height,
});
/** 목록에서 쓰는 작은 파일(`-s`)이 함께 있는 사진. */
const withThumb = (name: string, width: number, height: number) => ({
  ...photo(name, width, height),
  thumb: `/rosytone/${name}-s.webp`,
});
const number = (index: number) => String(index).padStart(2, "0");
const swatch = (id: string, index: number) =>
  photo(`${id}-${number(index)}-swatch`, 320, 320);

const categories: CategoryView[] = groups.map(({ id, name }) => ({
  id,
  slug: id,
  name,
}));

/** 판매하기 전에 주인이 채울 자리. */
const legal = [
  ["전성분", "포장에 적힌 전성분을 그대로 적어 주세요"],
  ["제조번호와 사용기한", "제품에 따로 표시"],
  ["화장품책임판매업자", "회사 이름을 적어 주세요"],
  ["제조국", "제조국을 적어 주세요"],
  ["사용할 때 주의사항", "포장에 적힌 주의사항을 그대로 적어 주세요"],
].map(([name, value]) => ({ name, value }));

const products: ProductView[] = items.map((item) => {
  const worn = item.shades.map((_, i) =>
    withThumb(`${item.id}-${number(i + 1)}`, 1080, 1350),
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
    images: [...worn, withThumb(`${item.id}-cut`, 1000, 1000)],
    detail: {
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
          image: withThumb(`${item.id}-cut`, 1000, 1000),
          title: item.pack[0],
          text: item.pack[1],
        },
      ],
      steps: {
        image: photo(`${item.id}-steps`, 1600, 800),
        items: [...item.steps],
      },
      reviews: [],
      legal,
      notice: "사진은 AI로 만들었고 가격과 용량은 견본이에요.",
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

const home: StorefrontView = {
  name: "ROSYTONE",
  categories,
  banners: banners.map(({ file, circle: [id, index], ...banner }) => ({
    ...banner,
    image: wide(file),
    circle: swatch(id, index),
    enabled: true,
  })),
  collections: collections.map(({ title, ids }) => ({
    title,
    products: pick(ids),
  })),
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
};

/** 테스트, 스토리, `pnpm seed:catalog` 가 함께 쓰는 견본 내용. */
export const sampleData = { products, categories, home };

export const sampleStorefront: StorefrontAPI = {
  find: async () => structuredClone(home),
};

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
