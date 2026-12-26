"use client";
import Link from "next/link";
import { Suspense, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { Recover } from "@/lib/components/recover";
import { Sheet, SheetContent, SheetTitle } from "@/lib/components/ui/sheet";
import { shopInfo } from "@/lib/shop-info";
import { sampleShop } from "@/lib/shop-mode";
import { shopText as t } from "@/lib/ui-text";
import { useBackClose } from "@/lib/use-back-close";
import { FamilyLinks } from "@/services/app/_components/color-families";
import { useCatalog } from "@/services/app/state/catalog";
import { useUser } from "@/services/app/state/user";

const OPEN = "rosytone:menu";
/** 머리글의 메뉴 버튼과 하단 탭의 메뉴가 같은 창을 연다. */
export const openShopMenu = () => window.dispatchEvent(new Event(OPEN));

const LINKS = [
  [t.lookbook, "/looks"],
  [t.saved, "/saved"],
  [t.cart, "/cart"],
  [t.orders, "/account/orders"],
] as const;

export function ShopMenu() {
  const { open, show, close, leave } = useBackClose("menu");
  useEffect(() => {
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  });
  return (
    <Sheet open={open} onOpenChange={(next) => !next && close()}>
      <SheetContent
        aria-describedby={undefined}
        className="rt-solid rt-menu"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) leave();
        }}
      >
        <SheetTitle className="sr-only">{t.menu}</SheetTitle>
        <div>
          <Member />
          <Suspense>
            <Categories />
          </Suspense>
          <h2>{t.byColor}</h2>
          <Suspense>
            <FamilyLinks replace />
          </Suspense>
          <ul>
            {LINKS.map(([name, href]) => (
              <MenuLink key={href} name={name} href={href} />
            ))}
            <Recover fallback={null}>
              <Suspense>
                <ContentLinks />
              </Suspense>
            </Recover>
          </ul>
          <h2>고객센터</h2>
          {!sampleShop && (
            <Link href={"tel:" + shopInfo.phone} className="rt-menu-tel">
              {shopInfo.phone}
            </Link>
          )}
          <p>{shopInfo.hours}, 주말·공휴일 휴무</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function MenuLink({ name, href }: { name: string; href: string }) {
  return (
    <li>
      <Link replace href={href}>
        {name}
        <ChevronRight />
      </Link>
    </li>
  );
}

/** 이벤트, 쿠폰, 매거진, 공지. 내용이 있을 때만 나온다. */
function ContentLinks() {
  const menus = useCatalog((s) => s.home.suspend()).data?.menus;
  return [...t.contentNav, ...t.couponNav, ...t.helpNav]
    .filter(([, , menu]) => menus?.[menu])
    .map(([name, href]) => <MenuLink key={href} name={name} href={href} />);
}

function Member() {
  const me = useUser((s) => s.me.data);
  const signedOut = !me && !sampleShop;
  return (
    <Link
      replace
      href={signedOut ? "/login" : "/account"}
      className="rt-menu-me"
    >
      <b>{me ? me.name + " 님" : signedOut ? "로그인" : t.account}</b>
      <ChevronRight />
    </Link>
  );
}

function Categories() {
  const categories = useCatalog((s) => s.categories.suspend()).data;
  return (
    <ul className="rt-menu-big">
      {categories.map((category) => (
        <li key={category.id}>
          <Link replace href={"/products?category=" + category.slug}>
            {category.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
