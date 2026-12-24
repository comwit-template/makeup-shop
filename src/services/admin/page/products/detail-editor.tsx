"use client";
import { Trash2 } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { Textarea } from "@/lib/components/ui/textarea";
import { TextField } from "@/lib/components/ui/text-field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";
import {
  colorFamilies,
  type ProductDetail,
  type ProductInput,
} from "@/lib/commerce";
import { ImageField } from "@/services/admin/_components";

const replace = <T,>(items: T[], index: number, patch: Partial<T>) =>
  items.map((item, i) => (i === index ? { ...item, ...patch } : item));
const without = <T,>(items: T[], index: number) =>
  items.filter((_, i) => i !== index);

/** 상세페이지 본문: 호수, 큰 사진과 글, 바르는 순서, 정보, 후기. */
export function DetailEditor({
  draft,
  onChange,
}: {
  draft: ProductInput;
  onChange(draft: ProductInput): void;
}) {
  const { detail } = draft;
  const update = (patch: Partial<ProductDetail>) =>
    onChange({ ...draft, detail: { ...detail, ...patch } });

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h3 className="text-title-md">큰 사진과 글</h3>
        {detail.scenes.map((scene, index) => (
          <div key={scene.image.url} className="flex gap-4">
            <img
              src={scene.image.thumb ?? scene.image.url}
              width={scene.image.width}
              height={scene.image.height}
              alt=""
              className="h-28 w-auto rounded-control"
            />
            <div className="flex-1 space-y-2">
              <Input
                aria-label={`사진 ${index + 1} 제목`}
                placeholder="제목"
                maxLength={60}
                value={scene.title}
                onChange={(event) =>
                  update({
                    scenes: replace(detail.scenes, index, {
                      title: event.target.value,
                    }),
                  })
                }
              />
              <Textarea
                aria-label={`사진 ${index + 1} 글`}
                placeholder="한두 문장"
                rows={2}
                maxLength={300}
                value={scene.text}
                onChange={(event) =>
                  update({
                    scenes: replace(detail.scenes, index, {
                      text: event.target.value,
                    }),
                  })
                }
              />
            </div>
            <RemoveButton
              label={`사진 ${index + 1} 제거`}
              onClick={() => update({ scenes: without(detail.scenes, index) })}
            />
          </div>
        ))}
        <ImageField
          label="사진 추가"
          helperText="위에서부터 순서대로 나옵니다. 최대 8장입니다."
          disabled={detail.scenes.length >= 8}
          onImage={(image) =>
            update({
              scenes: [...detail.scenes, { image, title: "", text: "" }],
            })
          }
        />
      </section>

      <section className="space-y-3">
        <h3 className="text-title-md">호수</h3>
        {detail.shades.map((shade, index) => (
          <div key={index} className="flex flex-wrap items-center gap-2">
            <Input
              bare
              type="color"
              aria-label={`호수 ${index + 1} 견본색`}
              className="size-9 cursor-pointer rounded-control"
              value={shade.hex}
              onChange={(event) =>
                update({
                  shades: replace(detail.shades, index, {
                    hex: event.target.value,
                  }),
                })
              }
            />
            <Input
              aria-label={`호수 ${index + 1} 이름`}
              placeholder="SKU 호수 값과 같은 이름"
              className="max-w-56"
              value={shade.name}
              onChange={(event) =>
                update({
                  shades: replace(detail.shades, index, {
                    name: event.target.value,
                  }),
                })
              }
            />
            <Select
              value={shade.family ?? "none"}
              onValueChange={(value) =>
                update({
                  shades: replace(detail.shades, index, {
                    family: colorFamilies.find((family) => family === value),
                  }),
                })
              }
            >
              <SelectTrigger aria-label={`호수 ${index + 1} 색 계열`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">색 계열 없음</SelectItem>
                {colorFamilies.map((family) => (
                  <SelectItem key={family} value={family}>
                    {family}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {shade.swatch && (
              <img
                src={shade.swatch.url}
                alt=""
                className="size-10 rounded-full object-cover"
              />
            )}
            {draft.images.map((image, photo) => (
              <Button
                key={image.url}
                type="button"
                variant="plain"
                size="none"
                aria-label={`${shade.name || "이 호수"}에 상품 사진 ${photo + 1} 연결`}
                aria-pressed={shade.image === image.url}
                className="rounded-control border-2 border-transparent opacity-50 aria-pressed:border-primary aria-pressed:opacity-100"
                onClick={() =>
                  update({
                    shades: replace(detail.shades, index, { image: image.url }),
                  })
                }
              >
                <img
                  src={image.thumb ?? image.url}
                  alt=""
                  className="size-10 rounded-control object-cover"
                />
              </Button>
            ))}
            <ImageField
              label="발색 사진"
              onImage={(swatch) =>
                update({ shades: replace(detail.shades, index, { swatch }) })
              }
            />
            <RemoveButton
              label={`호수 ${index + 1} 제거`}
              onClick={() => update({ shades: without(detail.shades, index) })}
            />
          </div>
        ))}
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={detail.shades.length >= 10}
          onClick={() =>
            update({
              shades: [...detail.shades, { name: "", hex: "#cf4655" }],
            })
          }
        >
          호수 추가
        </Button>
      </section>

      <section className="space-y-3">
        <h3 className="text-title-md">바르는 순서</h3>
        {detail.steps && (
          <div className="flex items-start gap-4">
            <img
              src={detail.steps.image.url}
              width={detail.steps.image.width}
              height={detail.steps.image.height}
              alt=""
              className="h-28 w-auto rounded-control"
            />
            <div className="flex-1 space-y-2">
              {detail.steps.items.map((text, index) => (
                <Input
                  key={index}
                  aria-label={`바르는 순서 ${index + 1}`}
                  maxLength={60}
                  value={text}
                  onChange={(event) =>
                    update({
                      steps: detail.steps && {
                        ...detail.steps,
                        items: detail.steps.items.map((old, i) =>
                          i === index ? event.target.value : old,
                        ),
                      },
                    })
                  }
                />
              ))}
            </div>
            <RemoveButton
              label="바르는 순서 제거"
              onClick={() => update({ steps: null })}
            />
          </div>
        )}
        <ImageField
          label={detail.steps ? "사진 바꾸기" : "사진 추가"}
          helperText="세 단계가 같은 너비로 나란히 있는 가로 사진입니다. 화면에서는 한 칸씩 나뉘어 나옵니다."
          onImage={(image) =>
            update({
              steps: { image, items: detail.steps?.items ?? ["", "", ""] },
            })
          }
        />
      </section>

      <FactFields
        title="상품 정보"
        example={["용량", "4.5g"]}
        facts={detail.facts}
        limit={8}
        onChange={(facts) => update({ facts })}
      />

      <FactFields
        title="판매할 때 꼭 적는 정보"
        example={["전성분", "포장에 적힌 전성분"]}
        facts={detail.legal}
        limit={12}
        onChange={(legal) => update({ legal })}
      />

      <section className="space-y-3">
        <h3 className="text-title-md">후기</h3>
        <p className="text-body text-soft-foreground">
          실제로 산 손님이 쓴 후기만 옮겨 주세요. 비어 있으면 상세에 후기 자리가
          나오지 않습니다.
        </p>
        {detail.reviews.map((review, index) => (
          <div key={index} className="flex gap-3">
            <div className="flex-1 space-y-2">
              <Textarea
                aria-label={`후기 ${index + 1} 글`}
                rows={2}
                maxLength={500}
                value={review.text}
                onChange={(event) =>
                  update({
                    reviews: replace(detail.reviews, index, {
                      text: event.target.value,
                    }),
                  })
                }
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  aria-label={`후기 ${index + 1} 호수`}
                  placeholder="01 마른 장미"
                  value={review.shade}
                  onChange={(event) =>
                    update({
                      reviews: replace(detail.reviews, index, {
                        shade: event.target.value,
                      }),
                    })
                  }
                />
                <Input
                  aria-label={`후기 ${index + 1} 날짜`}
                  placeholder="2026.12.24"
                  value={review.date}
                  onChange={(event) =>
                    update({
                      reviews: replace(detail.reviews, index, {
                        date: event.target.value,
                      }),
                    })
                  }
                />
              </div>
            </div>
            <RemoveButton
              label={`후기 ${index + 1} 제거`}
              onClick={() =>
                update({ reviews: without(detail.reviews, index) })
              }
            />
          </div>
        ))}
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={detail.reviews.length >= 50}
          onClick={() =>
            update({
              reviews: [...detail.reviews, { text: "", shade: "", date: "" }],
            })
          }
        >
          후기 추가
        </Button>
      </section>

      <TextField label="맨 아래 안내" helperText="비우면 나오지 않습니다.">
        <Input
          value={detail.notice}
          maxLength={200}
          onChange={(event) => update({ notice: event.target.value })}
        />
      </TextField>
    </div>
  );
}

function RemoveButton({ label, onClick }: { label: string; onClick(): void }) {
  return (
    <Button
      type="button"
      size="icon"
      variant="ghost"
      aria-label={label}
      onClick={onClick}
    >
      <Trash2 />
    </Button>
  );
}

function FactFields({
  title,
  example,
  facts,
  limit,
  onChange,
}: {
  title: string;
  example: readonly [string, string];
  facts: ProductDetail["facts"];
  limit: number;
  onChange(facts: ProductDetail["facts"]): void;
}) {
  return (
    <section className="space-y-3">
      <h3 className="text-title-md">{title}</h3>
      {facts.map((fact, index) => (
        <div key={index} className="grid grid-cols-[1fr_2fr_auto] gap-3">
          <Input
            aria-label={`${title} ${index + 1} 이름`}
            placeholder={example[0]}
            maxLength={30}
            value={fact.name}
            onChange={(event) =>
              onChange(replace(facts, index, { name: event.target.value }))
            }
          />
          <Input
            aria-label={`${title} ${index + 1} 내용`}
            placeholder={example[1]}
            maxLength={200}
            value={fact.value}
            onChange={(event) =>
              onChange(replace(facts, index, { value: event.target.value }))
            }
          />
          <RemoveButton
            label={`${title} ${index + 1} 제거`}
            onClick={() => onChange(without(facts, index))}
          />
        </div>
      ))}
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={facts.length >= limit}
        onClick={() => onChange([...facts, { name: "", value: "" }])}
      >
        정보 추가
      </Button>
    </section>
  );
}
