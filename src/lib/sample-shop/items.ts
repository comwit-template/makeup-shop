import type { ColorFamily } from "@/lib/commerce";

/**
 * 견본 상품. 이름, 가격, 용량, 재고는 모두 예시이고 사진은 AI로 만들었다(docs/rosytone-images.md).
 * 사진 파일은 `public/rosytone/{상품 id}-{이름}.webp` 이다. 호수 순서가 사진 번호(01, 02…)와 같다.
 */
export const groups = [
  { id: "tint", name: "틴트" },
  { id: "lipstick", name: "립스틱" },
  { id: "gloss", name: "글로스" },
  { id: "shadow", name: "섀도" },
  { id: "glitter", name: "글리터" },
  { id: "liner", name: "라이너" },
  { id: "blusher", name: "블러셔" },
  { id: "highlighter", name: "하이라이터" },
] as const;

type Pair = readonly [string, string];
type Item = {
  id: string;
  name: string;
  group: (typeof groups)[number]["id"];
  price: number;
  text: string;
  /** [이름, 색 계열, 견본색]. 견본색은 발색 사진에서 잰 값이다. */
  shades: readonly (readonly [string, ColorFamily, string])[];
  /** 바른 사진만으로 어떤 제품인지 알기 어려워 목록에 용기 사진을 먼저 보인다.
   * cut 은 상세의 패키지 사진(1:1), card 는 목록에 맞춰 찍은 사진(10:11)이다. */
  cover?: "cut" | "card";
  /** 품절로 보여 줄 호수 번호. */
  soldOut?: readonly number[];
  /** 용량, 제형, 마무리감. */
  spec: readonly [string, string, string];
  texture: Pair;
  pack: Pair;
  steps: readonly [string, string, string];
};

export const items: readonly Item[] = [
  {
    id: "velvet-tint",
    name: "번짐 벨벳 틴트",
    group: "tint",
    price: 14000,
    text: "입술 안쪽에 바르고 손끝으로 두드리면 경계가 부드럽게 번져요.",
    shades: [
      ["마른 장미", "로즈", "#ab4449"],
      ["살구잼", "코랄", "#cb5444"],
      ["무화과", "플럼", "#7b2730"],
      ["벽돌길", "브라운", "#963c31"],
      ["첫 앵두", "레드", "#a91d2b"],
    ],
    spec: ["4.5g", "무스", "벨벳"],
    texture: ["공기를 머금은 무스", "얇게 펴면 물들고, 겹치면 또렷해져요."],
    pack: ["납작한 팁", "넓은 면으로 입술을 채우고 팁 끝으로 입꼬리를 그려요."],
    steps: [
      "입술 안쪽에 점을 찍어요",
      "손끝으로 가장자리를 풀어요",
      "안쪽만 한 번 더 채워요",
    ],
  },
  {
    id: "powder-blush",
    name: "가루 블러셔",
    group: "blusher",
    price: 17000,
    text: "브러시로 가볍게 쓸어 보송하게 마무리하는 블러셔.",
    shades: [
      ["복숭아", "코랄", "#f5a087"],
      ["들장미", "로즈", "#e98686"],
      ["라일락", "플럼", "#dfa2aa"],
      ["햇볕", "베이지", "#dd8d73"],
    ],
    spec: ["6g", "파우더", "매트"],
    texture: ["고운 파우더", "브러시를 한 번 털고 바르면 색이 연하게 퍼져요."],
    pack: ["거울까지 한 손에", "뚜껑을 열면 바로 거울이 나와요."],
    steps: [
      "볼 가운데에 브러시를 톡 놓아요",
      "광대 쪽으로 가볍게 쓸어요",
      "남은 가루로 콧등을 스쳐요",
    ],
  },
  {
    id: "wet-glitter",
    name: "젖은 글리터",
    group: "glitter",
    price: 14000,
    text: "눈꺼풀 한가운데, 물방울만 한 반짝임.",
    shades: [
      ["로즈쿼츠", "로즈", "#db9f92"],
      ["샴페인", "골드", "#ddb28f"],
      ["코퍼", "브라운", "#b66740"],
    ],
    spec: ["3.2g", "리퀴드", "글리터"],
    texture: ["빛을 담은 투명 젤", "투명한 젤 사이로 작은 펄이 반짝여요."],
    pack: ["실처럼 가는 봉", "원하는 자리에 한 방울씩 놓을 수 있어요."],
    steps: [
      "눈꺼풀 가운데에 점을 찍어요",
      "손끝으로 눌러 넓혀요",
      "마르기 전에 한 겹 더 얹어요",
    ],
  },
  {
    id: "satin-lipstick",
    name: "결 새틴 립스틱",
    group: "lipstick",
    price: 19000,
    text: "입술 주름을 따라 흐르는 은은한 윤기.",
    shades: [
      ["누드 베이지", "베이지", "#c97565"],
      ["말린 로즈", "로즈", "#b44b4b"],
      ["클래식 레드", "레드", "#a81a21"],
      ["모카", "브라운", "#8f4737"],
    ],
    spec: ["3.4g", "스틱", "새틴"],
    texture: ["녹인 버터 같은 결", "입술을 따라 부드럽게 펴 발라요."],
    pack: ["둥근 모서리", "손에 쥐었을 때 걸리는 데가 없어요."],
    steps: [
      "윗입술 산부터 시작해요",
      "아랫입술을 따라 한 번에 그어요",
      "휴지로 살짝 눌러 마무리해요",
    ],
  },
  {
    id: "single-shadow",
    cover: "cut",
    name: "한 칸 섀도",
    group: "shadow",
    price: 9000,
    text: "베이지부터 플럼까지, 한 색씩 고르는 매트 섀도.",
    shades: [
      ["모래", "베이지", "#d6a183"],
      ["마른 잎", "브라운", "#ab6c53"],
      ["먼지 장미", "로즈", "#c07b77"],
      ["가지", "플럼", "#805455"],
    ],
    spec: ["1.8g", "파우더", "매트"],
    texture: ["눌러 담은 가루", "눈두덩에 얇고 고르게 퍼져요."],
    pack: ["동전만 한 케이스", "자주 쓰는 색만 골라 가볍게 챙겨요."],
    steps: [
      "브러시로 눈두덩 가운데에 얹어요",
      "눈썹뼈 아래까지 둥글게 풀어요",
      "남은 색을 눈 아래에 스쳐요",
    ],
  },
  {
    id: "glass-gloss",
    name: "유리알 립글로스",
    group: "gloss",
    price: 12000,
    text: "맨입술에도, 틴트 위에도. 유리처럼 맑은 한 겹.",
    shades: [
      ["맑은 핑크", "로즈", "#ee9b95"],
      ["꿀 살구", "코랄", "#e38351"],
      ["베리 시럽", "플럼", "#ba404d"],
    ],
    spec: ["4.8g", "글로스", "유리광"],
    texture: ["천천히 흐르는 시럽", "도톰하게 올라가 빛을 또렷하게 되비춰요."],
    pack: ["색이 비치는 튜브", "파우치에서 바로 찾을 수 있어요."],
    steps: [
      "아랫입술 가운데에 올려요",
      "입꼬리까지 얇게 펴요",
      "가운데만 한 방울 더 얹어요",
    ],
  },
  {
    id: "liquid-blush",
    cover: "cut",
    name: "스미는 리퀴드 블러셔",
    group: "blusher",
    price: 16000,
    text: "볼에 조금씩 두드려 농도를 맞추는 리퀴드 블러셔.",
    shades: [
      ["로즈", "로즈", "#e1737a"],
      ["코랄", "코랄", "#e77465"],
      ["베리", "플럼", "#b85263"],
    ],
    spec: ["7ml", "리퀴드", "촉촉한 윤기"],
    texture: ["얇게 스미는 물감", "두드릴수록 경계가 풀려요."],
    pack: ["물방울 모양 병", "한 번에 한 점씩, 양을 맞추기 쉬워요."],
    steps: [
      "광대 아래에 점 세 개를 찍어요",
      "손끝으로 톡톡 두드려요",
      "손에 남은 색으로 볼 가장자리를 풀어요",
    ],
  },
  {
    id: "powder-glow",
    cover: "cut",
    name: "빛가루 하이라이터",
    group: "highlighter",
    price: 20000,
    text: "광대와 콧대를 따라 은은하게 빛나는 펄.",
    shades: [
      ["진주", "베이지", "#ebd0bf"],
      ["로즈골드", "골드", "#e7b7a1"],
    ],
    spec: ["7g", "파우더", "펄"],
    texture: ["고운 펄", "브러시로 얇게 펴면 빛을 받는 곳에 윤기가 돌아요."],
    pack: ["넓은 거울 케이스", "광대와 콧대를 한눈에 볼 수 있어요."],
    steps: [
      "부채 브러시로 광대 위를 쓸어요",
      "바깥쪽으로 얇게 이어요",
      "콧대와 입술 산에 한 번씩 스쳐요",
    ],
  },
  {
    id: "quad-palette",
    cover: "cut",
    name: "네 칸 섀도 팔레트",
    group: "shadow",
    price: 28000,
    text: "베이스와 음영을 위한 매트 세 색에 포인트 펄 한 색.",
    shades: [
      ["로즈 브라운", "로즈", "#ae6759"],
      ["애프리콧 브릭", "코랄", "#c46e49"],
    ],
    spec: ["7.2g", "파우더", "매트와 펄"],
    texture: [
      "세 칸은 매트, 한 칸은 펄",
      "밝은 색은 눈두덩에 넓게, 짙은 색은 속눈썹 가까이에 발라요.",
    ],
    pack: ["손바닥만 한 네 칸", "베이스부터 라인까지 하나로 끝나요."],
    steps: [
      "가장 밝은 색을 눈두덩에 깔아요",
      "짙은 색으로 속눈썹 선을 채워요",
      "펄을 가운데에 얹어요",
    ],
  },
  {
    id: "water-tint",
    name: "물막 워터 틴트",
    group: "tint",
    price: 13000,
    text: "투명한 물막 아래로 비치는 과일빛.",
    shades: [
      ["복숭아물", "코랄", "#e56b5b"],
      ["연한 장미", "로즈", "#dc5560"],
      ["체리즙", "레드", "#b9102b"],
      ["자두물", "플럼", "#7c1b39"],
    ],
    soldOut: [4],
    spec: ["5g", "워터 젤", "물광"],
    texture: ["빛이 통과하는 젤", "바르는 횟수만큼 색이 깊어져요."],
    pack: ["속이 비치는 병", "남은 양이 그대로 보여요."],
    steps: [
      "아랫입술부터 얇게 발라요",
      "입술을 맞대 색을 옮겨요",
      "마른 뒤 한 겹 더 발라요",
    ],
  },
  {
    id: "matte-lipstick",
    name: "포근 매트 립스틱",
    group: "lipstick",
    price: 19000,
    text: "가루처럼 보송하게, 색은 묵직하게.",
    shades: [
      ["테라코타", "코랄", "#ad493d"],
      ["버건디", "플럼", "#77202a"],
      ["로즈우드", "로즈", "#a45354"],
    ],
    spec: ["3.2g", "스틱", "매트"],
    texture: ["보송하게 눌린 색", "얇게 펴 바른 뒤 안쪽만 한 번 더 채워요."],
    pack: ["각진 케이스", "책상 위에서 굴러가지 않아요."],
    steps: [
      "브러시로 아랫입술 선을 잡아요",
      "안쪽을 립스틱으로 채워요",
      "입술을 다물었다 떼요",
    ],
  },
  {
    id: "shadow-stick",
    cover: "card",
    name: "쓱 섀도 스틱",
    group: "shadow",
    price: 13000,
    text: "스틱으로 한 줄 긋고 손끝으로 펴는 크림 섀도.",
    shades: [
      ["샴페인", "골드", "#d6ac90"],
      ["밤 껍질", "브라운", "#7c4b38"],
      ["모브", "플럼", "#ab7b7b"],
    ],
    spec: ["1.4g", "크림 스틱", "새틴"],
    texture: ["크림처럼 미끄러지는 심", "마르기 전까지 넉넉히 풀 수 있어요."],
    pack: ["돌려 쓰는 스틱", "깎을 필요 없이 돌려서 써요."],
    steps: [
      "속눈썹 가까이에 한 줄 그어요",
      "약지로 위로 풀어요",
      "눈 아래에도 짧게 이어요",
    ],
  },
  {
    id: "cheek-balm",
    cover: "cut",
    name: "크림 치크밤",
    group: "blusher",
    price: 15000,
    text: "손끝으로 녹여 볼에 두드리는 크림 밤.",
    shades: [
      ["살구", "코랄", "#e78669"],
      ["장미", "로즈", "#dc7475"],
    ],
    spec: ["5g", "크림 밤", "자연스러운 윤기"],
    texture: ["손끝에서 녹는 밤", "손가락으로 얇게 펴면 볼에 윤기가 돌아요."],
    pack: ["작은 단지", "손끝 하나가 딱 들어가요."],
    steps: [
      "손끝에 덜어 볼에 톡 얹어요",
      "바깥으로 두드려 풀어요",
      "볼 중앙에 색을 한 번 더 얹어요",
    ],
  },
  {
    id: "brush-liner",
    cover: "card",
    name: "가는 붓 아이라이너",
    group: "liner",
    price: 13000,
    text: "속눈썹 사이를 메우는 가는 붓끝.",
    shades: [
      ["블랙", "블랙", "#1f1717"],
      ["브라운", "브라운", "#3c2117"],
    ],
    spec: ["0.5g", "붓펜", "세미 매트"],
    texture: ["한 번에 이어지는 먹빛", "힘을 주는 만큼 굵기가 달라져요."],
    pack: ["볼펜만 한 굵기", "펜처럼 쥐고 눈꼬리까지 짧게 이어 그려요."],
    steps: [
      "속눈썹 사이를 점으로 메워요",
      "눈꼬리를 짧게 빼요",
      "눈을 뜨고 길이를 맞춰요",
    ],
  },
  {
    id: "glaze-stick",
    cover: "cut",
    name: "이슬 하이라이터 스틱",
    group: "highlighter",
    price: 17000,
    text: "펄 없이 광대와 콧등에 윤기를 더하는 밤 스틱.",
    shades: [
      ["맑은 이슬", "베이지", "#efd2bd"],
      ["분홍 빛", "로즈", "#efb9b5"],
    ],
    spec: ["8g", "밤 스틱", "물광"],
    texture: ["반짝이 없는 투명 광", "피부색을 바꾸지 않고 윤기만 남겨요."],
    pack: ["짧고 통통한 스틱", "화장 위에 덧바르기 좋은 크기예요."],
    steps: [
      "광대 위를 가볍게 문질러요",
      "손끝으로 경계를 두드려요",
      "콧등과 눈썹뼈에도 얹어요",
    ],
  },
  {
    id: "lash-mascara",
    cover: "cut",
    name: "한 올 마스카라",
    group: "liner",
    price: 15000,
    text: "뭉치지 않게 한 올씩, 길게 빗어요.",
    shades: [
      ["블랙", "블랙", "#251a1b"],
      ["브라운", "브라운", "#42251d"],
    ],
    spec: ["8g", "크림", "롱래시"],
    texture: ["얇게 감기는 크림", "덧발라도 무겁지 않은 두께예요."],
    pack: ["살짝 휜 브러시", "눈 모양을 따라 끝까지 닿아요."],
    steps: [
      "뿌리에 브러시를 대고 잠깐 멈춰요",
      "아래 속눈썹은 세워서 빗어요",
      "마른 뒤 끝만 한 번 더 빗어요",
    ],
  },
  {
    id: "tinted-balm",
    cover: "cut",
    name: "스민 컬러 립밤",
    group: "gloss",
    price: 11000,
    text: "본래 입술색이 비치는 촉촉한 컬러 립밤.",
    shades: [
      ["로즈", "로즈", "#c3595d"],
      ["코코아", "브라운", "#954b3b"],
    ],
    spec: ["3.5g", "밤 스틱", "촉촉한 윤기"],
    texture: ["체온에 풀리는 밤", "입술 색 위에 얇게 겹쳐져요."],
    pack: ["한 손에 돌리는 스틱", "가방에서 꺼내 바로 발라요."],
    steps: [
      "윗입술에 두 번 문질러요",
      "아랫입술에 한 번 이어요",
      "생각날 때마다 덧발라요",
    ],
  },
  {
    id: "brow-pencil",
    cover: "card",
    name: "얇은 브로우 펜슬",
    group: "liner",
    price: 9000,
    text: "눈썹 결 사이에 한 올을 더 그려요.",
    shades: [
      ["애쉬 브라운", "베이지", "#856656"],
      ["다크 브라운", "브라운", "#593b32"],
      ["레드 브라운", "브라운", "#845342"],
    ],
    spec: ["0.08g", "펜슬", "매트"],
    texture: [
      "단단하고 얇은 심",
      "힘을 빼고 짧게 그으면 가는 선을 그리기 쉬워요.",
    ],
    pack: ["반대쪽은 스크루 브러시", "그리고 바로 빗을 수 있어요."],
    steps: [
      "브러시로 결을 위로 빗어요",
      "빈 곳을 짧은 선으로 채워요",
      "앞머리는 빗어서 풀어요",
    ],
  },
  {
    id: "flake-glitter",
    name: "조각 글리터",
    group: "glitter",
    price: 15000,
    text: "눈 밑에 몇 조각, 밤에는 조금 더.",
    shades: [
      ["금빛 조각", "골드", "#d08f5e"],
      ["분홍 조각", "로즈", "#e08f94"],
    ],
    soldOut: [2],
    spec: ["2g", "젤 글리터", "글리터"],
    texture: ["크기가 다른 조각", "보는 자리마다 다른 색으로 빛나요."],
    pack: ["속이 보이는 단지", "브러시로 원하는 만큼만 떠요."],
    steps: [
      "납작한 브러시로 조금 떠요",
      "눈꺼풀 가운데에 눌러 붙여요",
      "눈 밑에 몇 조각만 얹어요",
    ],
  },
  {
    id: "lip-liner",
    cover: "card",
    name: "입술 선 펜슬",
    group: "liner",
    price: 10000,
    text: "선을 그리고 안으로 풀면 그대로 립 메이크업.",
    shades: [
      ["베이지 로즈", "베이지", "#b96d61"],
      ["로즈", "로즈", "#aa5152"],
      ["브릭", "브라운", "#944338"],
    ],
    spec: ["0.3g", "펜슬", "매트"],
    texture: ["부드럽게 그어지는 심", "선은 또렷하게, 안쪽은 쉽게 풀려요."],
    pack: ["돌려 쓰는 펜슬", "심을 조금씩 돌려 빼서 입술선을 따라 그려요."],
    steps: [
      "윗입술 산을 먼저 그려요",
      "아랫입술 가운데를 이어요",
      "안쪽으로 짧게 그으며 채워요",
    ],
  },
];

/** 홈 배너. `circle` 은 [상품 id, 호수 번호]의 발색 사진이다. */
export const banners = [
  {
    file: "banner-1",
    alt: "번짐 벨벳 틴트 01 마른 장미를 바른 입술",
    title: "보송한 로즈",
    circle: ["velvet-tint", 1],
  },
  {
    file: "banner-2",
    alt: "눈꺼풀에 젖은 듯한 장밋빛 글리터를 바른 여성",
    title: "로즈빛 펄",
    circle: ["wet-glitter", 1],
  },
  {
    file: "banner-3",
    alt: "복숭앗빛 볼로 옅게 웃는 여성",
    title: "복숭앗빛 코랄",
    circle: ["powder-blush", 1],
    darkText: true,
  },
] as const;

export const collections = [
  {
    title: "입술부터 고른다면",
    ids: [
      "velvet-tint",
      "satin-lipstick",
      "glass-gloss",
      "water-tint",
      "matte-lipstick",
      "tinted-balm",
    ],
  },
  {
    title: "섀도부터 글리터까지",
    ids: [
      "wet-glitter",
      "single-shadow",
      "quad-palette",
      "shadow-stick",
      "brush-liner",
    ],
  },
  {
    title: "블러셔와 하이라이터",
    ids: [
      "powder-blush",
      "liquid-blush",
      "cheek-balm",
      "powder-glow",
      "glaze-stick",
    ],
  },
] as const;

/** 메이크업 룩. [상품 id, 호수 번호] */
export const looks = [
  {
    title: "들장미 뺨",
    file: "look-wildrose",
    items: [
      ["cheek-balm", 2],
      ["liquid-blush", 1],
      ["tinted-balm", 1],
    ],
  },
  {
    title: "마른 장미",
    file: "banner-1",
    items: [
      ["velvet-tint", 1],
      ["powder-blush", 2],
      ["single-shadow", 3],
    ],
  },
  {
    title: "젖은 눈매",
    file: "banner-2",
    items: [
      ["wet-glitter", 1],
      ["flake-glitter", 1],
      ["shadow-stick", 3],
      ["glass-gloss", 1],
    ],
  },
  {
    title: "무화과 밤",
    file: "look-fig",
    items: [
      ["velvet-tint", 3],
      ["quad-palette", 1],
      ["lash-mascara", 1],
    ],
  },
  {
    title: "붉은 한 점",
    file: "look-red",
    items: [
      ["satin-lipstick", 3],
      ["brush-liner", 1],
      ["powder-glow", 1],
    ],
  },
  {
    title: "복숭아 오후",
    file: "banner-3",
    items: [
      ["powder-blush", 1],
      ["water-tint", 1],
      ["glaze-stick", 1],
    ],
  },
  {
    title: "모래빛 하루",
    file: "look-sand",
    items: [
      ["single-shadow", 1],
      ["brow-pencil", 1],
      ["tinted-balm", 2],
    ],
  },
  {
    title: "벽돌색 저녁",
    file: "look-brick",
    items: [
      ["matte-lipstick", 1],
      ["lip-liner", 3],
      ["quad-palette", 2],
    ],
  },
] as const;
