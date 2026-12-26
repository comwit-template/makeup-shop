"use client";
import Link from "next/link";
import { Suspense } from "react";
import { Recover } from "@/lib/components/recover";
import { sampleShop } from "@/lib/shop-mode";
import { shopInfo } from "@/lib/shop-info";
import { shopText as t } from "@/lib/ui-text";
import { useCatalog } from "@/services/app/state/catalog";

export function ShopFooter() {
  return (
    <footer className="rt-foot">
      <div className="rt-wrap">
        <div className="rt-foot-help">
          <h2>고객센터</h2>
          {sampleShop ? (
            <Link href="/faq">자주 묻는 질문</Link>
          ) : (
            <Link href={"tel:" + shopInfo.phone}>{shopInfo.phone}</Link>
          )}
          <p>{shopInfo.hours}, 주말·공휴일 휴무</p>
        </div>
        <nav aria-label="바닥글">
          <Link href="/products">전체 상품</Link>
          <Link href="/looks">{t.lookbook}</Link>
          <Recover fallback={null}>
            <Suspense>
              <ContentLinks />
            </Suspense>
          </Recover>
          <Link href="/account/orders">{t.orders}</Link>
          <Link href="/account">{t.account}</Link>
        </nav>
        {!sampleShop && (
          <p>
            {shopInfo.company} · 대표 {shopInfo.owner} · 사업자등록번호{" "}
            {shopInfo.businessNumber} · 통신판매업 {shopInfo.mailOrderNumber} ·
            화장품책임판매업 {shopInfo.cosmeticsNumber}
            <br />
            {shopInfo.address} · {shopInfo.email}
          </p>
        )}
      </div>
    </footer>
  );
}

/** 이벤트, 매거진, 공지. 내용이 있을 때만 나온다. */
function ContentLinks() {
  const menus = useCatalog((s) => s.home.suspend()).data?.menus;
  return [...t.contentNav, ...t.helpNav]
    .filter(([, , menu]) => menus?.[menu] && !(sampleShop && menu === "faqs"))
    .map(([label, href]) => (
      <Link key={href} href={href}>
        {label}
      </Link>
    ));
}
