import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { detailImages, productSchema } from "@/lib/commerce";
import { sampleCatalog, sampleData } from "@/lib/sample-shop";
import { SETUP_PROMPT } from "@/lib/setup-prompt";
import { storefrontSchema } from "@/lib/storefront";
import { matches } from "@/services/app/page/products/filter";
import { familiesOf } from "@/services/app/_components/color-families";
import { shadeOf, shadePhoto } from "@/services/app/state/shop";

const { products, categories, home } = sampleData;

it("fills every category and links banners, collections and looks to real products", async () => {
  for (const category of categories) {
    const page = await sampleCatalog.findAll(
      { search: "", status: "", categoryId: category.id },
      { page: 1, limit: 20 },
    );
    expect(page.total, category.name).toBeGreaterThan(0);
  }
  expect(home.banners).toHaveLength(3);
  for (const banner of home.banners) {
    const url = new URL(banner.href, "https://shop.invalid");
    const product = products.find((p) => url.pathname === "/products/" + p.id)!;
    const shade = product.detail.shades.find(
      (item) => item.name === url.searchParams.get("shade"),
    )!;
    expect(shade.swatch).toEqual(banner.circle);
    expect(banner.action).toBe(shade.name + " 보기");
    expect(banner.text).toContain(product.priceLabel);
  }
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
    expect(detail.shades.length, name).toBeGreaterThan(0);
    expect(detail.shades.map((shade) => shade.name)).toEqual(
      skus.map((sku) => sku.options[0].value),
    );
    // 호수마다 바른 사진이 따로 있어야 비교가 된다.
    expect(new Set(detail.shades.map((shade) => shade.image)).size).toBe(
      detail.shades.length,
    );
    for (const shade of detail.shades) expect(shade.swatch).toBeDefined();
    expect(detail.scenes.length, name).toBeGreaterThan(0);
    expect(detail.facts.length, name).toBeGreaterThan(0);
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
  const [product] = products;
  const shade = shadeOf(product, product.skus.at(-1)!);
  expect(shade).toBe(product.detail.shades.at(-1));
  expect(shadePhoto(product, shade)?.url).toBe(shade?.image);
  expect(shadePhoto(product, undefined)).toBe(product.images[0]);
  const families = products.flatMap((item) =>
    item.detail.shades.flatMap((item) => item.family ?? []),
  );
  expect(new Set(familiesOf(products).map(([family]) => family))).toEqual(
    new Set(families),
  );
  expect(familiesOf(products)).toHaveLength(new Set(families).size);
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
  const [first] = products;
  const shade = first.detail.shades[0];
  // 견본 상품이 바뀌어도 조건마다 맞는 것과 맞지 않는 것을 하나씩 만들어 본다.
  const other = structuredClone(first);
  other.name = "다른 상품";
  other.description = "";
  other.detail = { ...other.detail, shades: [], facts: [] };
  for (const sku of other.skus) sku.available = 0;
  other.skus[0].price = first.skus[0].price < 15000 ? 15000 : 14000;
  const find = (conditions: Partial<typeof every>) =>
    [first, other].filter((item) => matches(item, { ...every, ...conditions }));
  expect(find({})).toEqual([first, other]);
  expect(find({ search: shade.name.replaceAll(" ", "") })).toEqual([first]);
  expect(find({ search: [...first.name].join(" ") })).toEqual([first]);
  expect(find({ color: shade.family })).toEqual([first]);
  const finish = first.detail.facts.find((fact) => fact.name === "마무리감");
  expect(find({ finish: finish?.value ?? "" })).toEqual(
    finish ? [first] : [first, other],
  );
  expect(find({ price: "under" })).toHaveLength(1);
  expect(find({ price: "over" })).toHaveLength(1);
  expect(find({ stock: "1" })).toEqual([first]);
  expect(find({ search: "없는 색 이름" })).toEqual([]);
});

it("shows the same setup message in the admin guide, README and AGENTS", () => {
  for (const file of ["README.md", "AGENTS.md"]) {
    // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
    const text = readFileSync(file, "utf8").replaceAll(/^ *> ?/gm, "");
    expect(text, file).toContain(SETUP_PROMPT);
  }
  // 작업 화면의 입력칸에 그대로 들어간다. 채울 빈칸이 줄마다 하나씩 있어야 한다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000);
  const blanks = SETUP_PROMPT.split("\n").filter((line) => line.endsWith(":"));
  expect(blanks.length).toBeGreaterThanOrEqual(5);
  expect(blanks.length).toBeLessThanOrEqual(8);
});
