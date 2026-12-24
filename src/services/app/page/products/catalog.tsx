"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, useLayoutEffect, useRef, type ReactNode } from "react";
import { Search } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";
import { shopText as t, storefrontText as text } from "@/lib/ui-text";
import {
  familiesOf,
  useProductList,
} from "@/services/app/_components/color-families";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { useCatalog } from "@/services/app/state/catalog";
import { finishOf, matches, type Conditions } from "./filter";
import { ProductList } from "./product-list";
import { ProductListSkeleton } from "./skeleton";

export function Catalog({ params }: { params: URLSearchParams }) {
  const router = useRouter();
  const categories = useCatalog((s) => s.categories.suspend());
  const read = (key: string) => (params.get(key) ?? "").trim().slice(0, 120);
  const slug = read("category");
  const category = categories.data.find((item) => item.slug === slug);
  const conditions: Conditions = {
    category,
    search: read("search"),
    color: read("color"),
    finish: read("finish"),
    price: read("price"),
    stock: read("stock"),
  };

  function hrefFor(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    return next.size ? "/products?" + next.toString() : "/products";
  }
  const pick = (key: string, value: string) =>
    router.push(hrefFor(key, value), { scroll: false });

  if (categories.isError)
    return (
      <p role="alert" className="rt-empty">
        {categories.error}
      </p>
    );

  return (
    <>
      <h1>
        {conditions.search
          ? `“${conditions.search}” 검색 결과`
          : (category?.name ?? text.allProducts)}
      </h1>
      <Suspense fallback={<ProductListSkeleton />}>
        <Results
          conditions={conditions}
          missing={Boolean(slug && !category)}
          params={params}
          hrefFor={hrefFor}
          pick={pick}
        >
          <Chips label={text.categories} selected={slug}>
            <Link
              scroll={false}
              href={hrefFor("category", "")}
              aria-current={slug ? undefined : "page"}
            >
              {t.all}
            </Link>
            {categories.data.map((item) => (
              <Link
                key={item.id}
                scroll={false}
                href={hrefFor("category", item.slug)}
                aria-current={item.slug === slug ? "page" : undefined}
              >
                {item.name}
              </Link>
            ))}
          </Chips>
          <form
            className="rt-find"
            key={"search:" + conditions.search}
            onSubmit={(event) => {
              event.preventDefault();
              const value = new FormData(event.currentTarget).get("search");
              router.push(hrefFor("search", String(value ?? "").trim()));
            }}
          >
            <Button
              variant="plain"
              size="none"
              type="submit"
              aria-label={t.search}
            >
              <Search />
            </Button>
            <Input
              bare
              name="search"
              defaultValue={conditions.search}
              maxLength={120}
              aria-label={text.searchProducts}
              placeholder={t.placeholder}
            />
          </form>
        </Results>
      </Suspense>
    </>
  );
}

const PRICES = [
  ["under", "15,000원 미만"],
  ["over", "15,000원 이상"],
] as const;
const SORTS = [
  ["low", "낮은 가격순"],
  ["high", "높은 가격순"],
] as const;

function Results({
  conditions,
  missing,
  params,
  hrefFor,
  pick,
  children,
}: {
  conditions: Conditions;
  /** 없는 카테고리 주소로 들어왔다. */
  missing: boolean;
  params: URLSearchParams;
  hrefFor(key: string, value: string): string;
  pick(key: string, value: string): void;
  /** 카테고리와 검색창. */
  children: ReactNode;
}) {
  const list = useProductList();
  const all = list.data.items;
  const { color, finish, price, stock } = conditions;
  const sort = params.get("sort") ?? "";
  const cost = (product: (typeof all)[number]) => product.skus[0]?.price ?? 0;
  const found = missing ? [] : all.filter((item) => matches(item, conditions));
  if (sort) {
    const way = sort === "high" ? -1 : 1;
    found.sort((a, b) => way * (cost(a) - cost(b)));
  }
  const finishes = [...new Set(all.map(finishOf).filter(Boolean))].map(
    (name) => [name, name] as const,
  );
  if (list.isError)
    return (
      <p role="alert" className="rt-empty">
        {list.error}
      </p>
    );
  return (
    <>
      <Chips label="색 계열" selected={color}>
        <Link
          scroll={false}
          href={hrefFor("color", "")}
          aria-current={color ? undefined : "true"}
        >
          {t.all}
        </Link>
        {familiesOf(all).map(([family, shade]) => (
          <Link
            key={family}
            scroll={false}
            href={hrefFor("color", family)}
            aria-current={family === color ? "true" : undefined}
          >
            <i style={{ background: shade.hex }} />
            {family}
          </Link>
        ))}
      </Chips>
      {children}
      <div className="rt-options-row">
        <Picker
          label="가격"
          value={price}
          options={PRICES}
          onPick={(value) => pick("price", value)}
        />
        <Picker
          label="마무리감"
          value={finish}
          options={finishes}
          onPick={(value) => pick("finish", value)}
        />
        <Button
          variant="plain"
          size="none"
          aria-pressed={Boolean(stock)}
          onClick={() => pick("stock", stock ? "" : "1")}
        >
          재고 있음
        </Button>
      </div>
      <div className="rt-count">
        <span aria-live="polite">
          <b>{found.length}</b>개
        </span>
        <Picker
          label="추천순"
          value={sort}
          options={SORTS}
          onPick={(value) => pick("sort", value)}
        />
      </div>
      <ProductList products={found} color={color} params={params} />
      <ShopFooter />
    </>
  );
}

function Picker({
  label,
  value,
  options,
  onPick,
}: {
  label: string;
  value: string;
  options: readonly (readonly [string, string])[];
  onPick(value: string): void;
}) {
  const known = options.some(([key]) => key === value);
  return (
    <Select
      value={known ? value : "all"}
      onValueChange={(next) => onPick(next === "all" ? "" : next)}
    >
      <SelectTrigger
        aria-label={label}
        className="rt-select"
        data-picked={known || undefined}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="rt-solid">
        <SelectItem value="all">{label}</SelectItem>
        {options.map(([key, name]) => (
          <SelectItem key={key} value={key}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** 옆으로 넘기는 알약 줄. 좁은 화면에서 뒤쪽 것을 골라도 고른 알약이 보이게 줄만 민다. */
function Chips({
  label,
  selected,
  children,
}: {
  label: string;
  selected: string;
  children: ReactNode;
}) {
  const nav = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const row = nav.current;
    const chip = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !chip) return;
    const offset =
      chip.getBoundingClientRect().left - row.getBoundingClientRect().left;
    row.scrollLeft += offset - (row.clientWidth - chip.clientWidth) / 2;
  }, [selected]);
  return (
    <nav ref={nav} className="rt-pills" aria-label={label}>
      {children}
    </nav>
  );
}
