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
const sheet = (id: string) => photo(`${id}-sheet`, 1500, 1000);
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
        name: "처음 오셨다면 쿠폰",
        value: 3000,
        minAmount: 20000,
      },
      {
        ...freshCoupon(),
        id: "LIP10",
        code: "LIP10",
        name: "립 두 가지 쿠폰",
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
        title: "새 색, 무화과와 벽돌길",
        summary: "번짐 벨벳 틴트에 짙은 색 두 가지를 더했어요.",
        image: look("fig"),
        mobileImage: null,
        couponId: "LIP10",
        startsAt: day(-4),
        endsAt: day(14),
        status: "published",
        body: [
          text(
            "## 보랏빛이 도는 색, 붉은 갈색\n\n**03 무화과**는 보랏빛이 도는 자두색이고, **04 벽돌길**은 붉은 기가 도는 갈색이에요. 둘 다 입술 안쪽에 점을 찍고 손끝으로 가장자리를 풀면 색이 부드럽게 이어져요.",
          ),
          image(
            photo("pair-fig-brick", 1500, 900),
            "같은 입술에 바른 무화과와 벽돌길",
            "왼쪽 03 무화과, 오른쪽 04 벽돌길",
          ),
          products("새 색이 들어온 틴트와 립 펜슬", "velvet-tint", "lip-liner"),
          text(
            "## 볼에는 이런 색\n\n입술이 짙은 날에는 볼을 한 톤 연하게 두어 보세요. 무화과에는 라일락, 벽돌길에는 햇볕이 잘 어울려요.",
          ),
          products("함께 바르는 볼 색", "powder-blush", "cheek-balm"),
        ],
      },
      {
        slug: "calm-face",
        title: "차분한 얼굴 만들기",
        summary: "모래색 눈매와 마른 장미 입술. 세 가지씩 골랐어요.",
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
        title: "처음 오셨다면",
        summary: "색을 고르는 순서 세 단계와 먼저 써 볼 다섯 가지.",
        image: sheet("velvet-tint"),
        mobileImage: null,
        couponId: "HELLO3000",
        startsAt: null,
        endsAt: null,
        status: "published",
        body: [
          text(
            "## 1. 색 계열부터\n\n홈의 **컬러로 고르기**에서 로즈, 코랄, 브라운처럼 평소 손이 가는 색을 눌러 보세요. 그 색을 바른 사진만 모여요.\n\n## 2. 두 색을 나란히\n\n상품 상세의 **두 색을 나란히**에서 고민되는 두 호수를 골라 보세요. 같은 얼굴이라 색만 달라 보여요.\n\n## 3. 마무리감 확인\n\n같은 색도 벨벳은 보송하게, 물광은 맑게 보여요. 목록에서 마무리감으로 걸러 볼 수 있어요.",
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
        summary: "로즈 계열 네 가지를 같은 얼굴에 발라 봤어요.",
        image: worn("velvet-tint-01"),
        status: "published",
        publishedAt: day(-3),
        body: [
          text(
            "이름에 장미가 들어간 색은 많아요. 그런데 나란히 놓으면 꽤 달라요. **얼마나 붉은지**와 **빛을 어떻게 되비추는지**를 보면 차이가 보여요.",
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
        image: worn("lip-liner-03"),
        status: "published",
        publishedAt: day(-18),
        body: [
          text(
            "틴트만 바르면 입술선이 흐려 보이는 날이 있어요. 비슷한 색 펜슬을 먼저 쓰면 정리가 쉬워요.\n\n1. 윗입술 산과 아랫입술 가운데를 펜슬로 짧게 이어요.\n2. 안쪽으로 몇 번 그어 선을 풀어요.\n3. 틴트를 입술 안쪽에 찍고 손끝으로 펜슬이 있는 곳까지 두드려요.",
          ),
          image(
            steps("lip-liner"),
            "펜슬로 입술선을 그리고 안으로 푸는 세 컷",
          ),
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
        image: worn("lash-mascara-01"),
        status: "published",
        publishedAt: day(-26),
        body: [
          text(
            "거울 앞에 오래 있을 수 없는 날에는 순서를 정해 두면 편해요.\n\n## 눈썹부터\n\n스크루 브러시로 결을 위로 빗고, 비어 보이는 곳만 짧은 선으로 채워요.",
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
          "주말과 공휴일에는 택배를 보내지 않아요. 연휴 전 마지막 평일 오후 2시까지 결제한 주문은 그날 보내고, 그 뒤에 들어온 주문은 연휴가 끝난 첫 평일부터 차례로 보내요.\n\n- 기본 배송비 3,000원\n- 상품 금액 50,000원 이상 무료배송(쿠폰을 쓰기 전 금액 기준)\n- 제주와 섬 지역은 하루 이틀 더 걸려요",
      },
      {
        id: "shade-photos",
        title: "호수 사진은 이렇게 보세요",
        pinned: false,
        status: "published",
        publishedAt: day(-9),
        content:
          "호수마다 같은 얼굴, 같은 각도, 같은 빛으로 맞춘 사진을 써요. 그래야 색만 비교할 수 있어요.\n\n- 동그란 발색은 종이 위에 두껍게 올린 색이라 입술이나 눈에 바르면 더 연해요\n- 바른 모습은 AI로 만든 예시 사진이에요\n- 화면 밝기와 피부 톤에 따라 실제 색과 다르게 보일 수 있어요",
      },
      {
        id: "exchange",
        title: "교환과 반품 기준",
        pinned: false,
        status: "published",
        publishedAt: day(-17),
        content:
          "받은 날부터 7일 안에 이메일로 알려 주세요. 주문 번호와 바꿀 호수를 함께 적어 주시면 빨라요.\n\n- 뜯지 않은 상품은 다른 호수로 바꾸거나 반품할 수 있어요. 왕복 배송비는 손님이 내요\n- 뜯었거나 바른 상품은 바꿔 드리기 어려워요\n- 잘못 보냈거나 불량인 상품은 받은 날부터 3개월 안에 알려 주시면 배송비 없이 바꿔 드려요",
      },
      {
        id: "new-box",
        title: "포장 상자를 바꿨어요",
        pinned: false,
        status: "published",
        publishedAt: day(-25),
        content:
          "립 제품 한두 개를 주문하셔도 상자가 너무 크다는 말씀이 있었어요. 작은 상자를 새로 만들어 상품 크기에 맞춰 보내 드려요.",
      },
    ],
    faqs: (
      [
        [
          "화면 색과 실제 색이 다른가요?",
          "화면 밝기와 피부 톤에 따라 다르게 보일 수 있어요. 바른 사진과 동그란 발색을 함께 보고, 상세의 **두 색을 나란히**에서 비슷한 색과 비교해 보세요.",
        ],
        [
          "다른 호수로 바꿀 수 있나요?",
          "뜯지 않은 상품은 받은 날부터 7일 안에 바꿀 수 있어요. 자세한 기준은 [공지](/notices)의 교환과 반품 기준에 적어 두었어요.",
        ],
        [
          "개봉하면 언제까지 쓰나요?",
          "제품마다 달라요. 포장에 적힌 사용기한이나 개봉 후 사용기간을 봐 주세요.",
        ],
        [
          "전성분은 어디서 보나요?",
          "상품 상세 아래쪽 **상품 정보**와 제품 포장에서 볼 수 있어요.",
        ],
        [
          "선물 포장이 되나요?",
          "선물 포장은 따로 하지 않아요. 선물로 보내실 때는 주문서의 배송지에 받는 분 주소를 적어 주세요.",
        ],
        [
          "품절된 색은 언제 들어오나요?",
          "들어오는 날이 정해지면 공지에 올려요. 찜해 두면 다시 찾기 편해요.",
        ],
        [
          "배송은 얼마나 걸리나요?",
          "평일 오후 2시 전에 결제하면 그날 보내요. 보통 하루나 이틀 뒤에 도착해요.",
        ],
        [
          "피부가 예민한데 써도 되나요?",
          "먼저 전성분을 확인하고 팔 안쪽에 조금 발라 보세요. 붉어지거나 가려우면 쓰지 말고 전문의와 상담해 주세요.",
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
