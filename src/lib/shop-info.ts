/** 화면 아래에 나오는 가게 정보. 판매를 시작하기 전에 실제 정보로 바꾼다. */
export const shopInfo = {
  company: "로지톤",
  owner: "홍길동",
  businessNumber: "000-00-00000",
  mailOrderNumber: "0000-지역-0000",
  address: "가게 주소",
  phone: "00-0000-0000",
  email: "hello@example.com",
  hours: "평일 10:00 – 17:00",
} as const;

/** 맨 위 띠 공지. 차례로 바뀌며 나온다. [글, 연결 주소] */
export const shopNotices: readonly (readonly [string, string])[] = [
  ["50,000원 이상 담으면 무료배송", "/products"],
  ["고민되는 두 호수, 상세에서 나란히 비교해 보세요", "/products"],
  ["메이크업 룩에서 함께 쓴 색까지 한 번에", "/looks"],
];
