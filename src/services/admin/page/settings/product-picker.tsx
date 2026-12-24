"use client";
import { Alert } from "@/lib/components/ui/alert";
import { Checkbox } from "@/lib/components/ui/checkbox";
import { Input } from "@/lib/components/ui/input";
import { Pager } from "@/lib/components/ui/pager";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";
import { useAdminCatalog } from "@/services/admin/state/catalog";

/** 홈 진열과 룩에 넣을 상품을 고른다. 고른 순서대로 나온다. 룩에서는 어떤 호수를 썼는지도 정한다. */
export function ProductPicker({
  title,
  limit,
  selected,
  shades,
  onChange,
  onShade,
}: {
  title: string;
  limit: number;
  selected: string[];
  /** 룩에서만 넘긴다. 상품 id 마다 고른 호수. */
  shades?: Record<string, string>;
  onChange(productIds: string[]): void;
  onShade(productId: string, shade: string): void;
}) {
  const catalog = useAdminCatalog((s) => ({
    list: s.list.load({
      filter: s.filter,
      pageable: { page: s.page, limit: 20 },
    }),
    filter: s.filter,
    actions: s.actions,
  }));
  return (
    <section className="space-y-3">
      <h3 className="text-title-md">{title}에 넣을 상품</h3>
      <Input
        aria-label="진열 상품 검색"
        value={catalog.filter.search}
        placeholder="상품명 검색"
        onChange={(event) =>
          catalog.actions.setFilter({ search: event.target.value })
        }
      />
      {catalog.list.isError && (
        <Alert tone="destructive">상품을 불러오지 못했습니다.</Alert>
      )}
      {catalog.list.data.items.map((product) => {
        const checked = selected.includes(product.id);
        return (
          <div key={product.id} className="flex items-center gap-3 py-2">
            <label className="flex flex-1 items-center gap-3">
              <Checkbox
                checked={checked}
                disabled={!checked && selected.length >= limit}
                onCheckedChange={(next) =>
                  onChange(
                    next
                      ? [...new Set([...selected, product.id])]
                      : selected.filter((id) => id !== product.id),
                  )
                }
              />
              {product.name}
              <span className="text-caption text-muted-foreground">
                {product.statusLabel}
              </span>
            </label>
            {shades && checked && product.detail.shades.length > 0 && (
              <Select
                value={shades[product.id] ?? product.detail.shades[0].name}
                onValueChange={(shade) => onShade(product.id, shade)}
              >
                <SelectTrigger aria-label={product.name + " 호수"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {product.detail.shades.map((shade) => (
                    <SelectItem key={shade.name} value={shade.name}>
                      {shade.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        );
      })}
      <Pager
        page={catalog.list.data.page}
        totalPages={catalog.list.data.totalPages}
        onChange={(page) => catalog.actions.setPage(page)}
      />
    </section>
  );
}
