import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { detailImages, productSchema } from "@/lib/commerce";
import { sampleCatalog, sampleData } from "@/lib/sample-shop";
import { storefrontSchema } from "@/lib/storefront";
import { matches } from "@/services/app/page/products/filter";
import { familiesOf } from "@/services/app/_components/color-families";
import { shadeOf, shadePhoto } from "@/services/app/state/shop";

const { products, categories, home } = sampleData;

it("fills every category and links banners, collections and looks to real products", async () => {
  expect(products).toHaveLength(20);
  for (const category of categories) {
    const page = await sampleCatalog.findAll(
      { search: "", status: "", categoryId: category.id },
      { page: 1, limit: 20 },
    );
    expect(page.total, category.name).toBeGreaterThanOrEqual(2);
  }
  const targets = categories.map(
    (category) => "/products?category=" + category.slug,
  );
  for (const banner of home.banners) expect(targets).toContain(banner.href);
  // 상세마다 함께 쓸 색이 나오려면 모든 상품이 한 룩에는 들어가야 한다.
  const worn = new Set(home.looks.flatMap((look) => look.products));
  for (const product of products) expect(worn, product.name).toContain(product);
  for (const look of home.looks)
    for (const product of look.products)
      expect(product.detail.shades.map((shade) => shade.name)).toContain(
        look.shades[product.id],
      );
});

it("completes every detail page with shade photos, swatches, steps, facts and stock", () => {
  for (const { detail, skus, images, name } of products) {
    const files = [...images, ...detailImages(detail)].flatMap((image) => [
      image.url,
      ...(image.thumb ? [image.thumb] : []),
    ]);
    for (const url of files) expect(existsSync("public" + url), url).toBe(true);
    expect(detail.shades.length, name).toBeGreaterThanOrEqual(2);
    expect(detail.shades.map((shade) => shade.name)).toEqual(
      skus.map((sku) => sku.options[0].value),
    );
    // 호수마다 바른 사진이 따로 있어야 비교가 된다.
    expect(new Set(detail.shades.map((shade) => shade.image)).size).toBe(
      detail.shades.length,
    );
    for (const shade of detail.shades) expect(shade.swatch).toBeDefined();
    expect(detail.scenes).toHaveLength(2);
    expect(detail.steps?.items).toHaveLength(3);
    expect(detail.facts.map((fact) => fact.name)).toEqual([
      "용량",
      "제형",
      "마무리감",
    ]);
    expect(skus.some((sku) => sku.available > 0)).toBe(true);
    // 견본에는 후기를 지어내지 않는다.
    expect(detail.reviews).toEqual([]);
  }
  const codes = products.flatMap((item) => item.skus.map((sku) => sku.code));
  expect(new Set(codes).size).toBe(codes.length);
});

it("stays inside the limits the administrator form enforces", () => {
  const absolute = (value: unknown) =>
    JSON.parse(
      JSON.stringify(value).replaceAll('"/rosytone/', '"https://a.invalid/'),
    );
  for (const product of products)
    expect(() =>
      productSchema.parse(
        absolute({
          ...product,
          id: undefined,
          categoryId: null,
          skus: product.skus.map(({ id: _id, ...sku }) => sku),
        }),
      ),
    ).not.toThrow();
  expect(() =>
    storefrontSchema.parse(
      absolute({ banners: home.banners, collections: [], looks: [] }),
    ),
  ).not.toThrow();
});

it("shows the photo of the chosen shade and one swatch per colour family", () => {
  const tint = products.find((item) => item.id === "velvet-tint")!;
  const fig = shadeOf(tint, tint.skus[2]);
  expect(fig?.name).toBe("03 무화과");
  expect(shadePhoto(tint, fig)?.url).toBe("/rosytone/velvet-tint-03.webp");
  expect(shadePhoto(tint, undefined)).toBe(tint.images[0]);
  expect(familiesOf(products).map(([family]) => family)).toEqual([
    "로즈",
    "코랄",
    "레드",
    "플럼",
    "베이지",
    "브라운",
    "골드",
    "블랙",
  ]);
  expect(familiesOf([])).toEqual([]);
});

it("filters by shade name, colour, finish, price and stock regardless of spaces", () => {
  const every = {
    category: undefined,
    search: "",
    color: "",
    finish: "",
    price: "",
    stock: "",
  };
  const find = (conditions: Partial<typeof every>) =>
    products
      .filter((item) => matches(item, { ...every, ...conditions }))
      .map((item) => item.id);
  expect(find({})).toHaveLength(20);
  expect(find({ search: "마른장미" })).toEqual(["velvet-tint"]);
  expect(find({ search: "립 밤" })).toEqual(["tinted-balm"]);
  expect(find({ color: "블랙" })).toEqual(["brush-liner", "lash-mascara"]);
  expect(find({ color: "레드", price: "under" })).toEqual([
    "velvet-tint",
    "water-tint",
  ]);
  expect(find({ finish: "새틴" })).toEqual(["satin-lipstick", "shadow-stick"]);
  expect(find({ search: "없는 색" })).toEqual([]);
  const soldOut = structuredClone(products[0]);
  for (const sku of soldOut.skus) sku.available = 0;
  expect(matches(soldOut, { ...every, stock: "1" })).toBe(false);
});
