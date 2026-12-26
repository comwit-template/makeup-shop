"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { formatMoney } from "@/lib/commerce";
import { sampleShop } from "@/lib/shop-mode";
import { Button } from "@/lib/components/ui/button";
import { shopText as t } from "@/lib/ui-text";
import { useBag } from "@/services/app/state/shop";
import { Stepper } from "@/services/app/_components/stepper";
import { CartSummary } from "./summary";

const subscribe = () => () => {};

export default function Cart() {
  // 로그인 전 장바구니는 이 브라우저에 있어서 서버가 그린 첫 화면에는 없다.
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return (
    <main className="rt-panel">
      {ready ? <CartItems /> : <h1>{t.cart}</h1>}
    </main>
  );
}

function CartItems() {
  const bag = useBag();
  const { items, member, busy, change } = bag;
  const blocked = busy || items.some((line) => !line.purchasable);
  const next = member || sampleShop ? "/checkout" : "/login";
  return (
    <>
      <h1>
        {t.cart} {items.length > 0 && <small>{items.length}</small>}
      </h1>
      {bag.error && <p role="alert">{bag.error}</p>}
      {member && bag.guest.length > 0 && <GuestLines bag={bag} />}
      {!items.length ? (
        <div className="rt-empty">
          <p>{busy ? "불러오는 중…" : t.empty}</p>
          <Link className="rt-primary" href="/products">
            {t.shop}
          </Link>
        </div>
      ) : (
        <>
          <ul>
            {items.map((line) => (
              <li key={line.skuId} className="rt-row rt-line">
                <Link href={"/products/" + line.productId}>
                  {line.image && (
                    <img
                      src={line.image.thumb ?? line.image.url}
                      width={line.image.width}
                      height={line.image.height}
                      alt={line.name}
                    />
                  )}
                </Link>
                <div>
                  <b>{line.name}</b>
                  <small>{line.optionLabel}</small>
                  <div>
                    <Stepper
                      count={line.quantity}
                      max={line.available}
                      disabled={busy}
                      onChange={(count) => void change(line, count)}
                    />
                    <strong>
                      {formatMoney(line.unitPrice * line.quantity)}
                    </strong>
                  </div>
                  {!line.purchasable && <p>재고를 확인해 주세요.</p>}
                </div>
                <Button
                  variant="plain"
                  size="none"
                  className="rt-remove"
                  aria-label={line.name + " 빼기"}
                  disabled={busy}
                  onClick={() => void change(line, 0)}
                >
                  <X />
                </Button>
              </li>
            ))}
          </ul>
          <CartSummary {...bag} />
          {blocked ? (
            <Button className="rt-primary" variant="plain" size="none" disabled>
              주문서 보기
            </Button>
          ) : (
            <Link className="rt-primary" href={next}>
              {next === "/login"
                ? "로그인하고 주문서 보기"
                : sampleShop
                  ? "테스트 주문서 보기"
                  : "주문서 보기"}
            </Link>
          )}
        </>
      )}
    </>
  );
}

/** 로그인하기 전에 담아 둔 상품을 회원 장바구니로 옮긴다. */
function GuestLines({ bag }: { bag: ReturnType<typeof useBag> }) {
  return (
    <div className="rt-row">
      <p>로그인 전에 담은 상품 {bag.guest.length}개</p>
      <Button
        disabled={bag.busy}
        onClick={async () => {
          for (const line of bag.guest) {
            const saved = bag.items.find((item) => item.skuId === line.skuId);
            const quantity = (saved?.quantity ?? 0) + line.quantity;
            if (await bag.change(line, quantity)) bag.discardGuest(line.skuId);
          }
        }}
      >
        함께 담기
      </Button>
    </div>
  );
}
