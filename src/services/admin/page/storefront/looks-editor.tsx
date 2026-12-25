"use client";
import { Input } from "@/lib/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";
import { TextField } from "@/lib/components/ui/text-field";
import type { StorefrontDocument } from "@/lib/storefront";
import { AdminSection, ImageField } from "@/services/admin/_components";
import { ProductPicker } from "@/services/admin/_components/content";
import { useAdminCatalog } from "@/services/admin/state/catalog";
import { ItemActions, replaceAt } from "./item-actions";

type Looks = StorefrontDocument["looks"];

/** 메이크업 룩. 첫 번째 룩은 홈의 「컬러로 고르기」 아래에 나온다. */
export function LooksEditor({
  looks,
  onChange,
}: {
  looks: Looks;
  onChange(looks: Looks): void;
}) {
  return (
    <AdminSection
      title="메이크업 룩"
      description="메이크업 룩 화면과 상품 상세의 함께 쓰면 좋은 색에 나옵니다. 첫 번째 룩은 홈에도 나옵니다."
    >
      {looks.map((look, index) => {
        const name = `룩 ${index + 1}`;
        const update = (change: Partial<Looks[number]>) =>
          onChange(replaceAt(looks, index, change));
        return (
          <section
            key={look.image.url + index}
            aria-label={name}
            className="space-y-3 rounded-card border border-border p-4"
          >
            <div className="flex items-start gap-3">
              <img
                src={look.image.thumb ?? look.image.url}
                width={look.image.width}
                height={look.image.height}
                alt={look.title}
                className="h-24 w-auto max-w-44 rounded-control object-cover"
              />
              <ItemActions
                name={name}
                items={looks}
                index={index}
                onChange={onChange}
              />
            </div>
            <TextField label="룩 이름" required>
              <Input
                value={look.title}
                maxLength={40}
                onChange={(event) => update({ title: event.target.value })}
              />
            </TextField>
            <ProductPicker
              label="쓴 상품"
              limit={8}
              selected={look.productIds}
              onChange={(productIds) => update({ productIds })}
            />
            <LookShades
              productIds={look.productIds}
              shades={look.shades}
              onChange={(shades) => update({ shades })}
            />
          </section>
        );
      })}
      <ImageField
        label="룩 추가"
        helperText="최대 24장입니다."
        disabled={looks.length >= 24}
        onImage={(image) =>
          onChange([...looks, { title: "", image, productIds: [], shades: {} }])
        }
      />
    </AdminSection>
  );
}

/** 룩에 쓴 호수. 정하지 않으면 첫 호수가 나온다. */
function LookShades({
  productIds,
  shades,
  onChange,
}: {
  productIds: string[];
  shades: Record<string, string>;
  onChange(shades: Record<string, string>): void;
}) {
  const picked = useAdminCatalog((s) =>
    productIds.length ? s.picked.load([...productIds]) : s.picked,
  );
  const products = picked.data.filter(
    (product) => productIds.includes(product.id) && product.shades.length > 0,
  );
  if (!products.length) return null;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {products.map((product) => (
        <TextField key={product.id} label={`${product.name} 호수`}>
          <Select
            value={shades[product.id] ?? product.shades[0]}
            onValueChange={(shade) =>
              onChange({ ...shades, [product.id]: shade })
            }
          >
            <SelectTrigger
              className="w-full"
              aria-label={`${product.name} 호수`}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {product.shades.map((shade) => (
                <SelectItem key={shade} value={shade}>
                  {shade}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </TextField>
      ))}
    </div>
  );
}
