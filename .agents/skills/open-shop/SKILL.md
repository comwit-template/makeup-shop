---
name: open-shop
description: Turn the sample shop into the owner's own shop. Fits the name, logo, colors, copy, products and shades, contact details, tab titles and share image to the business, connects database and storage, copies the products, detail pages, photos, stock, banners and looks into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their business details, asks to fit the site to their shop, connect a database or storage, edit products in the admin, start selling, take real orders or logins, or asks why the admin is empty or an order was not received.
---

# Open the shop

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-shop`, and
their cart and orders stay in their own browser. This skill makes that sample the
owner's shop, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 가게에 맞게 바꿔 줘": fit the shop first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:catalog` succeeds with 0 new products (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SHOP_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/shop-info.ts`. Note what is filled in, what is blank and what still says
   로지톤, ROSYTONE or a placeholder. If the shop is already live, change it in the admin
   instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, legal details for the footer (대표, 사업자등록번호, 통신판매업 번호), what the package
   says for each product (전성분, 책임판매업자, 제조국, cautions), a logo and photos if they
   have any, and the admin login ID and password (step 9). Do not ask again for what was
   given. If the owner says to decide or leaves something open,
   keep the sample there and list it at the end. Keep working on what is already known.
3. **Fit the shop to the business.** Change every place in the table below, then open the
   home, `/products`, one product, `/looks`, the cart and the order sheet at 1440px and 390px.
   `grep -rn "로지톤\|ROSYTONE" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the
   shop copied in, and the site switched to the real shop at the end. The setup message or
   a request to connect is the approval for the remaining steps, migration included: go
   on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Follow `docs/shop-resources.md`: `setup_database`, then
   `setup_storage` with `"public": true`, and run every returned `nextSteps`. Keep
   the existing schema and storage client; do not install a generic scaffold.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the shop.** Run `pnpm seed:catalog`. It uploads the photos and registers the
   categories, products with their shades, detail pages and stock, banners, home sections
   and looks, then the coupons, events, magazine, notices and FAQs. It takes a few minutes.
   It never overwrites what the owner edited or a saved home, or brings back what was deleted.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SHOP_MODE=live`, `APP_URL` and `SITE_URL` (the deployed address in
   `upsert_envs`, see Deploy step 1 in `AGENTS.md`; the local one in `.env`, without
   `SITE_URL`), `SHOP_NAME`, and
   different long random values for `APP_AUTH_SECRET` and `ADMIN_AUTH_SECRET` if
   missing. Keep existing secrets, since changing them signs everyone out. Set the admin
   path with `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too.
9. **Admin account.** The owner chooses the login ID and password. Follow
   `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one product and the admin product
   list with what you checked in step 3 (or the sample). Run `pnpm run validate` and
   `pnpm test`, commit, push, publish and open the live site.

## What to change for the business

Use only what the owner gave. Never invent years in business, reviews, awards,
certifications, origins or allergens; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name, English name, one-line intro, contact, address, opening hours, business numbers | `src/lib/shop-info.ts`. App name, tab titles, footer and share text follow it. |
| Logo text at the top | `public/rosytone/wordmark.svg`. Replace it with the owner's logo. Without one, draw nothing: in `Wordmark` (`src/services/app/_components/shop-tools.tsx`) show `shopInfo.name` as text. |
| Tab titles and search descriptions | `title` in `src/lib/seo/site-config.ts`, `metadata` in `src/app/(app)/(top-level)/products/page.tsx` and `looks/page.tsx` |
| Categories, products, shades, prices, detail pages | `groups` and `items` in `src/lib/sample-shop/items.ts`. Replace the sample products; do not mix them with real ones. Each shade needs a family from `colorFamilies` (`src/lib/commerce/product-detail.ts`), a color and two photos: worn and swatch. |
| Banners, home sections, looks | `banners`, `collections` and `looks` in the same file. They point at product ids and shade numbers, so change them with the products. Every product belongs to a look, or its page has no "함께 쓰면 좋은 색". |
| Events, coupons, magazine, notices, FAQs, top announcement | `src/lib/sample-shop/content-items.ts`. Write them for the business and its products. Delivery, exchange and coupon rules must be the owner's real rules: ask once, and delete a coupon or event the owner will not honour. Dates are days from today, so the copy starts on the day `seed:catalog` runs. |
| What a review asks (skin tone, finish) | `reviewFields` in `src/lib/shop-info.ts`. Never write reviews. |
| Container photo shown first in lists | `cover` of an item in `items.ts`: `"cut"` uses `{product id}-cut.webp` (1:1), `"card"` uses `{product id}-card.webp` (10:11). |
| Legal details and the AI photo notice | `legalOf` and `notice` in `src/lib/sample-shop/index.ts` |
| Delivery fee and free delivery | `SHIPPING_FEE` and `FREE_SHIPPING_FROM` in `src/lib/sample-shop/bag.ts`, `shipping` in `src/lib/ui-text.ts`, the announcement and notices in `content-items.ts`, and `SHOP_SHIPPING_FEE` and `SHOP_FREE_SHIPPING_THRESHOLD` in `.env` and `upsert_envs` |
| Words such as 호수, 메이크업 룩, 바르는 순서 | `shopText` in `src/lib/ui-text.ts`, then `grep -rn "호수\|메이크업\|바르는\|색조" src/services src/app src/lib/seo` |
| Colors | The `:root` block under "가게 테마" in `src/app/globals.css`, `themeColor` in `src/lib/pwa/config.ts`. Keep text contrast at 4.5:1 or more. |
| Photos | `public/rosytone/`, named `{product id}-{name}.webp`; sizes are set in `src/lib/sample-shop/index.ts`. Use the owner's photos. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:catalog` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any product is registered. |
| The shop is empty after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SHOP_MODE` out, publish, finish step 7, then switch again. |
| The home or a product did not change on a rerun | Intended: saved homes and existing products are never overwritten. Edit them in the admin. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live shop looks like the one just checked. Give the full admin address and say where things are:
  상품과 SKU → 수정 → 상세페이지 for shades, swatches, photos, text and legal details;
  홈 화면 for the announcement line, banners, home sections and looks; 이벤트, 쿠폰, 매거진,
  리뷰, 공지와 자주 묻는 것 under 콘텐츠; 재고 for stock.
- Products, shades, prices, volumes and stock are examples and the photos are
  AI-made. They must be replaced before selling, along with the business details. Ask whether
  the owner has photos of the real colours: an AI photo can make a buyer pick the wrong shade.
  Each detail page says the worn photos are AI-made until the owner clears "맨 아래 안내".
- Cosmetics must show 전성분, 사용기한, 제조업자와 책임판매업자, 제조국 and cautions for every
  product. The sample only says "제품 포장에 표시" under "판매할 때 꼭 적는 정보". Do not invent them.
- Reviews come only from customers who bought the product, on the order page after shipping.
- Orders open only after payment is set up. Until then checkout says payment is being
  prepared. When asked, continue with "Payment continuation" in `AGENTS.md`.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-shop` to change a live shop. Use the admin.
- Do not delete `src/lib/sample-shop` or `public/rosytone`: category pictures, the logo,
  stories and tests use them.
