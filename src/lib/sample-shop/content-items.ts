import type { ContentBlock } from "@/lib/content";
import { freshCoupon } from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";
import { kstMidnight } from "@/lib/kst";
import type { SampleContent } from "./content";
import { items } from "./items";

/**
 * 견본 이벤트, 쿠폰, 매거진, 공지, 자주 묻는 것. 가게를 열 때 `pnpm seed:catalog` 가 DB 로 옮긴다.
 * 배송과 교환 규칙은 예시이니 실제 규칙으로 바꾼다. 상품은 items.ts 의 id 로 적는다.
 */
const photo = (name: string, width: number, height: number): ImageAsset => ({
  url: `/rosytone/${name}.webp`,
  width,
  height,
});
const look = (name: string) => photo(`look-${name}`, 1400, 1120);
/** 호수를 바른 사진. */
const worn = (name: string) => photo(name, 960, 1200);
const steps = (id: string) => photo(`${id}-steps`, 1600, 800);
const text = (markdown: string): ContentBlock => ({ type: "text", markdown });
const image = (
  asset: ImageAsset,
  alt: string,
  caption?: string,
): ContentBlock => ({ type: "image", image: asset, alt, caption });
const products = (title: string, ...productIds: string[]): ContentBlock => ({
  type: "products",
  title,
  productIds,
});
const lipIds = items
  .filter((item) => ["tint", "lipstick", "gloss"].includes(item.group))
  .map((item) => item.id);

export function sampleContent(now = Date.now()): SampleContent {
  /** 오늘 자정에서 며칠 떨어진 자정. 언제 열어도 진행 중으로 보인다. */
  const day = (offset: number) => kstMidnight(now, offset);
  return {
    announcements: [
      {
        text: "50,000원 이상 담으면 무료배송",
        href: "/products",
        startsAt: null,
        endsAt: null,
        enabled: true,
      },
      {
        text: "연휴 배송 일정 보기",
        href: "/notices",
        startsAt: null,
        endsAt: null,
        enabled: true,
      },
    ],
    coupons: [
      {
        ...freshCoupon(),
        id: "HELLO3000",
        code: "HELLO3000",
        name: "쇼핑 쿠폰",
        value: 3000,
        minAmount: 20000,
      },
      {
        ...freshCoupon(),
        id: "LIP10",
        code: "LIP10",
        name: "틴트·립스틱·글로스 쿠폰",
        type: "percent",
        value: 10,
        minAmount: 24000,
        maxDiscount: 5000,
        productIds: lipIds,
        startsAt: day(-4),
        endsAt: day(14),
      },
      {
        ...freshCoupon(),
        id: "LOOK4000",
        code: "LOOK4000",
        name: "룩 하나 쿠폰",
        value: 4000,
        minAmount: 35000,
        startsAt: day(-6),
        endsAt: day(20),
      },
    ],
    events: [
      {
        slug: "fig-and-brick",
        title: "무화과와 벽돌길",
        summary: "번짐 벨벳 틴트 03 무화과와 04 벽돌길의 발색 비교",
        image: photo("event-fig-brick", 1500, 1000),
        mobileImage: photo("event-fig-brick-m", 1120, 1400),
        couponId: "LIP10",
        startsAt: day(-4),
        endsAt: day(14),
        status: "published",
        body: [
          text(
            "## 자두색과 붉은 갈색\n\n**03 무화과**는 보랏빛이 도는 자두색이고, **04 벽돌길**은 붉은 기가 도는 갈색이에요. 둘 다 입술 안쪽에 점을 찍고 손끝으로 가장자리를 풀면 색이 부드럽게 이어져요.",
          ),
          image(
            photo("pair-fig-brick", 1500, 900),
            "같은 입술에 바른 무화과와 벽돌길",
            "왼쪽 03 무화과, 오른쪽 04 벽돌길",
          ),
          products("틴트와 립 펜슬", "velvet-tint", "lip-liner"),
          text(
            "## 블러셔 조합\n\n입술이 짙은 날에는 볼을 한 톤 연하게 두어 보세요. 무화과에는 라일락, 벽돌길에는 햇볕이 잘 어울려요.",
          ),
          products("함께 바르는 볼 색", "powder-blush", "cheek-balm"),
        ],
      },
      {
        slug: "calm-face",
        title: "차분한 얼굴 만들기",
        summary: "베이지와 로즈, 세 가지 제품으로 완성하는 두 가지 룩",
        image: look("sand"),
        mobileImage: null,
        couponId: "LOOK4000",
        startsAt: day(-6),
        endsAt: day(20),
        status: "published",
        body: [
          text(
            "## 모래빛 하루\n\n눈두덩에 모래색을 얇게 깔고 눈썹 빈 곳만 채워요. 입술에는 코코아색 립밤을 문질러 주면 끝이에요.",
          ),
          products(
            "모래빛 하루에 쓴 것",
            "single-shadow",
            "brow-pencil",
            "tinted-balm",
          ),
          image(
            photo("banner-1", 1860, 846),
            "마른 장미색 입술로 턱을 괴고 정면을 보는 여성",
          ),
          text(
            "## 마른 장미\n\n입술, 볼, 눈에 같은 장미 계열을 올려요. 입술은 01 마른 장미, 볼은 02 들장미, 눈은 03 먼지 장미를 썼어요.",
          ),
          products(
            "마른 장미에 쓴 것",
            "velvet-tint",
            "powder-blush",
            "single-shadow",
          ),
        ],
      },
      {
        slug: "first-colors",
        title: "내게 맞는 색 고르기",
        summary: "색 계열과 마무리감으로 고르는 다섯 가지 제품",
        image: photo("event-first", 1500, 1000),
        mobileImage: null,
        couponId: "HELLO3000",
        startsAt: day(-20),
        endsAt: null,
        status: "published",
        body: [
          text(
            "## 1. 색 계열\n\n로즈 계열에는 틴트 **01 마른 장미**와 블러셔 **02 들장미**가 있어요. **컬러로 고르기**에서 로즈를 고르면 두 제품의 발색을 함께 볼 수 있어요.\n\n## 2. 두 색을 나란히\n\n번짐 벨벳 틴트의 로즈와 코랄이 고민이라면 같은 입술에 바른 01 마른 장미와 02 살구잼을 비교해 보세요.\n\n## 3. 마무리감\n\n보송한 입술에는 벨벳, 맑은 윤기에는 물광. 상품 목록에서 마무리감으로도 고를 수 있어요.",
          ),
          products(
            "먼저 써 볼 다섯 가지",
            "velvet-tint",
            "tinted-balm",
            "powder-blush",
            "single-shadow",
            "brush-liner",
          ),
        ],
      },
      {
        slug: "autumn-brown",
        title: "가을 브라운",
        summary: "테라코타 입술과 마른 잎 눈매.",
        image: look("brick"),
        mobileImage: null,
        couponId: null,
        startsAt: day(-70),
        endsAt: day(-30),
        status: "published",
        body: [
          text(
            "## 갈색은 붉은 기를 먼저 보세요\n\n붉은 기가 도는 갈색은 입술에, 노란 기가 도는 갈색은 눈에 올리면 서로 섞이지 않아요.",
          ),
          products("", "matte-lipstick", "lip-liner", "quad-palette"),
        ],
      },
    ],
    articles: [
      {
        slug: "four-roses",
        title: "같은 장미색인데 왜 다를까",
        summary: "같은 입술에서 비교한 로즈 계열 틴트와 립스틱 네 가지",
        image: worn("velvet-tint-01"),
        status: "published",
        publishedAt: day(-3),
        body: [
          text(
            "맑고 붉은 장미색을 찾는다면 **마른 장미**와 **연한 장미**를, 차분하고 짙은 색을 원한다면 **말린 로즈**와 **로즈우드**를 비교해 보세요.",
          ),
          image(
            photo("four-roses", 1400, 1526),
            "같은 입술에 바른 장미색 네 가지",
            "윗줄 마른 장미, 연한 장미. 아랫줄 말린 로즈, 로즈우드",
          ),
          text(
            "## 붉은 기가 많은 쪽\n\n번짐 벨벳 틴트의 마른 장미와 물막 워터 틴트의 연한 장미예요. 마른 장미는 보송하고, 연한 장미는 물기가 돌아 더 밝아 보여요.\n\n## 회색 기가 도는 쪽\n\n결 새틴 립스틱의 말린 로즈와 포근 매트 립스틱의 로즈우드예요. 차분해 보이고, 로즈우드 쪽이 조금 더 짙어요.",
          ),
          products(
            "네 가지 장미색",
            "velvet-tint",
            "water-tint",
            "satin-lipstick",
            "matte-lipstick",
          ),
        ],
      },
      {
        slug: "where-to-blush",
        title: "블러셔는 어디서부터",
        summary: "볼 가운데, 광대, 콧등. 시작하는 자리만 바꿔도 달라 보여요.",
        image: worn("powder-blush-02"),
        status: "published",
        publishedAt: day(-10),
        body: [
          text(
            "브러시를 처음 내려놓은 자리에 색이 가장 많이 묻어요. 그래서 어디서 시작하는지를 먼저 정하면 쉬워요.\n\n- **볼 가운데**: 웃을 때 올라오는 자리예요. 동그랗게 풀면 앞에서 색이 잘 보여요.\n- **광대 위**: 귀 쪽으로 쓸어 올리면 옆에서 볼 때 또렷해요.\n- **콧등**: 브러시에 남은 가루로 한 번만 스쳐요. 햇볕을 쬔 듯한 색이 돼요.",
          ),
          image(
            steps("powder-blush"),
            "볼 가운데에서 광대로 블러셔를 쓸어 올리는 세 컷",
            "볼 가운데에 놓고, 광대 쪽으로 쓸고, 남은 색을 풀어요",
          ),
          products(
            "가루, 물감, 크림",
            "powder-blush",
            "liquid-blush",
            "cheek-balm",
          ),
        ],
      },
      {
        slug: "tint-and-pencil",
        title: "틴트와 립 펜슬 같이 쓰기",
        summary: "선을 먼저 그리고, 틴트는 안쪽에만.",
        image: photo("cover-pencil", 960, 1056),
        status: "published",
        publishedAt: day(-18),
        body: [
          text(
            "틴트만 바르면 입술선이 흐려 보이는 날이 있어요. 비슷한 색 펜슬을 먼저 쓰면 정리가 쉬워요.\n\n1. 윗입술 산과 아랫입술 가운데를 펜슬로 짧게 이어요.\n2. 안쪽으로 몇 번 그어 선을 풀어요.\n3. 틴트를 입술 안쪽에 찍고 손끝으로 펜슬이 있는 곳까지 두드려요.",
          ),
          image(steps("lip-liner"), "펜슬로 입술선을 그리고 안으로 푸는 세 컷"),
          text(
            "## 색은 이렇게 맞춰요\n\n펜슬은 틴트와 같은 계열로, 한 톤 연하거나 비슷한 것이 편해요. 마른 장미에는 로즈, 벽돌길에는 브릭을 써 보세요.",
          ),
          products("같이 쓴 것", "lip-liner", "velvet-tint"),
        ],
      },
      {
        slug: "five-minutes",
        title: "출근 전 5분",
        summary: "립밤, 브로우, 마스카라. 세 가지만 챙겨요.",
        image: photo("cover-morning", 960, 1056),
        status: "published",
        publishedAt: day(-26),
        body: [
          text(
            "## 눈썹부터\n\n스크루 브러시로 결을 위로 빗고, 비어 보이는 곳만 짧은 선으로 채워요.",
          ),
          image(steps("brow-pencil"), "눈썹 결을 빗고 빈 곳을 채우는 세 컷"),
          text(
            "## 속눈썹은 한 번만\n\n뿌리에 브러시를 대고 잠깐 멈췄다가 위로 빗어요.\n\n## 립밤은 나가면서\n\n거울 없이 발라도 되는 색이라 현관에서 발라도 괜찮아요.",
          ),
          products(
            "챙긴 세 가지",
            "brow-pencil",
            "lash-mascara",
            "tinted-balm",
          ),
        ],
      },
    ],
    notices: [
      {
        id: "holiday-shipping",
        title: "연휴 배송 일정",
        pinned: true,
        status: "published",
        publishedAt: day(-2),
        content:
          "주말과 공휴일에는 발송하지 않습니다. 연휴 전 마지막 평일 오후 2시까지 결제한 주문은 당일 발송합니다. 이후 결제 건은 연휴가 끝난 첫 평일부터 순서대로 발송합니다.\n\n- 기본 배송비 3,000원\n- 쿠폰 할인 전 상품 금액 50,000원 이상 무료배송\n- 제주·도서 지역은 1~2일 더 걸립니다.",
      },
      {
        id: "shade-photos",
        title: "발색 사진과 실제 색상 차이",
        pinned: false,
        status: "published",
        publishedAt: day(-9),
        content:
          "원형 발색 사진은 종이에 제품을 두껍게 바른 색입니다. 입술이나 눈에 얇게 바르면 더 연하게 보일 수 있습니다. 같은 모델의 발색 사진을 나란히 놓고 호수별 차이를 비교해 보세요. 화면 밝기와 피부 톤에 따라 실제 발색은 다를 수 있습니다.",
      },
      {
        id: "exchange",
        title: "교환과 반품 기준",
        pinned: false,
        status: "published",
        publishedAt: day(-17),
        content:
          "상품을 받은 날부터 7일 이내에 이메일로 주문 번호와 함께 신청해 주세요. 호수 교환을 원하시면 원하는 호수도 적어 주세요.\n\n- 미개봉 상품은 다른 호수로 교환하거나 반품할 수 있습니다. 왕복 배송비는 고객이 부담합니다.\n- 개봉하거나 사용한 상품은 교환이 어렵습니다.\n- 오배송·불량 상품은 받은 날부터 3개월 이내에 알려 주시면 배송비 없이 교환해 드립니다.",
      },
      {
        id: "new-box",
        title: "립 제품 포장 안내",
        pinned: false,
        status: "published",
        publishedAt: day(-25),
        content:
          "립 제품 한두 개는 상품 크기에 맞는 작은 상자에 담아 보냅니다.",
      },
    ],
    faqs: (
      [
        [
          "화면 색과 실제 색이 다른가요?",
          "화면 밝기와 피부 톤에 따라 실제 발색과 차이가 날 수 있습니다. 상품 상세의 **두 색을 나란히**에서 같은 모델의 발색을 비교할 수 있습니다.",
        ],
        [
          "다른 호수로 바꿀 수 있나요?",
          "미개봉 상품은 수령일로부터 7일 이내에 이메일로 교환을 요청할 수 있습니다. 왕복 배송비와 오배송·불량 상품의 교환 조건은 [공지](/notices)의 교환과 반품 기준을 참고해 주세요.",
        ],
        [
          "개봉하면 언제까지 쓰나요?",
          "제품마다 다릅니다. 제품 포장에 적힌 사용기한과 개봉 후 사용기간을 확인해 주세요.",
        ],
        ["전성분은 어디서 보나요?", "제품 포장에 전성분을 표시합니다."],
        [
          "선물 포장이 되나요?",
          "별도 선물 포장은 제공하지 않습니다. 받는 분의 주소를 배송지로 지정할 수 있습니다.",
        ],
        [
          "품절된 색은 언제 들어오나요?",
          "재입고 일정은 확정 후 [공지](/notices)에 안내합니다.",
        ],
        [
          "배송은 얼마나 걸리나요?",
          "평일 오후 2시 전 결제 건은 당일 발송합니다. 배송은 보통 발송 후 1~2일 걸립니다.",
        ],
        [
          "피부가 예민한데 써도 되나요?",
          "먼저 전성분을 확인하고 팔 안쪽에 조금 발라 보세요. 붉어지거나 가려우면 사용을 중단하고 전문의와 상담해 주세요.",
        ],
      ] as const
    ).map(([question, answer], index) => ({
      id: `faq-${index + 1}`,
      question,
      answer,
      position: index + 1,
      status: "published" as const,
    })),
  };
}
