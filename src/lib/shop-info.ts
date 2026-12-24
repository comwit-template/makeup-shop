/** 가게 이름과 정보. 화면 제목, 앱 이름, 공유 문구, 하단 정보가 모두 여기서 나온다. 판매를 시작하기 전에 실제 정보로 바꾼다. */
export const shopInfo = {
  name: "로지톤",
  /** 탭 제목에 이름과 함께 나오는 영어 이름. 없으면 비운다. */
  englishName: "ROSYTONE",
  /** 검색 결과와 공유 미리보기에 나오는 한 문장. */
  description:
    "같은 얼굴에 바른 사진으로 호수를 나란히 비교해 보세요. 틴트, 섀도, 글리터, 블러셔까지 색 계열로 골라 담는 색조 화장품.",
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
