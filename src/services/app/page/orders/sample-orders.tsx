"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { shopText as t } from "@/lib/ui-text";
import { useShop } from "@/services/app/state/shop";

const subscribe = () => () => {};

/** 이 브라우저에 남은 견본 주문. */
export function SampleOrders() {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const { orders } = useShop();
  return (
    <main className="rt-panel">
      <h1>테스트 주문 내역</h1>
      <p>이 브라우저에 저장한 최근 10건까지 표시합니다. {t.sampleOrder}</p>
      {ready && !orders.length && (
        <div className="rt-empty">
          <p>저장한 테스트 주문이 없습니다.</p>
          <Link className="rt-primary" href="/products">
            {t.shop}
          </Link>
        </div>
      )}
      {ready &&
        orders.map((order) => (
          <section key={order.id}>
            <div className="rt-total">
              <h2>{order.orderedLabel}</h2>
              <b>{order.totalLabel}</b>
            </div>
            <ul>
              {order.items.map((item) => (
                <li key={item.skuId} className="rt-row rt-line" data-compact>
                  {item.image && (
                    <img
                      src={item.image.thumb ?? item.image.url}
                      width={item.image.width}
                      height={item.image.height}
                      alt=""
                    />
                  )}
                  <div>
                    <b>{item.name}</b>
                    <small>
                      {item.optionLabel}, {item.quantity}개
                    </small>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
    </main>
  );
}
