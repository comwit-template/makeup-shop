"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Menu } from "lucide-react";
import { useMobile } from "@comwit/ui";
import { Button } from "@/lib/components/ui/button";
import { shopText as t } from "@/lib/ui-text";
import { AnnouncementBar } from "@/services/app/_components/announcement-bar";
import { ShopActions, Wordmark } from "@/services/app/_components/shop-tools";
import { useCatalog } from "@/services/app/state/catalog";
import { openShopMenu, ShopMenu } from "./shop-menu";

/**
 * 상세, 로그인, 주문서의 데스크톱 머리글. 휴대폰에서는 화면마다 뒤로가기 바가 있어 그리지 않는다.
 * 서버는 화면 폭을 모르므로 일단 그려 보내고, 좁은 화면에서는 CSS(`.rt-desktop`)가 가린다.
 */
export function DesktopShopNavigation() {
  const { isMobile, detected } = useMobile();
  return detected && isMobile ? null : <Header className="rt-desktop" />;
}

export function ShopHeader() {
  return (
    <>
      <Suspense fallback={null}>
        <AnnouncementBar />
      </Suspense>
      <Header />
      <ShopMenu />
    </>
  );
}

function Header({ className = "" }: { className?: string }) {
  return (
    <header className={"shop-header " + className}>
      <div className="rt-wrap">
        <Wordmark />
        <nav aria-label="쇼핑 메뉴" className="rt-tabs">
          <Suspense>
            <Tabs />
          </Suspense>
        </nav>
        <ShopActions>
          <Button
            variant="plain"
            size="none"
            className="rt-mobile"
            aria-haspopup="dialog"
            aria-label={t.menu}
            onClick={openShopMenu}
          >
            <Menu />
          </Button>
        </ShopActions>
      </div>
    </header>
  );
}

function Tabs() {
  const path = usePathname();
  const slug = useSearchParams().get("category") ?? "";
  const { categories, menus } = useCatalog((s) => ({
    categories: s.categories.suspend().data,
    menus: s.home.suspend().data?.menus,
  }));
  const onList = path === "/products";
  return (
    <>
      <Link
        href="/products"
        aria-current={onList && !slug ? "page" : undefined}
      >
        {t.all}
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={"/products?category=" + category.slug}
          aria-current={onList && slug === category.slug ? "page" : undefined}
        >
          {category.name}
        </Link>
      ))}
      <Link
        href="/looks"
        className="rt-tab-look"
        aria-current={path === "/looks" ? "page" : undefined}
      >
        {t.looks}
      </Link>
      {t.contentNav
        .filter(([, , menu]) => menus?.[menu])
        .map(([label, href]) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
    </>
  );
}
