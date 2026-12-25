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
  /** 화장품책임판매업 등록번호. 화장품을 팔 때 바닥글에 나온다. */
  cosmeticsNumber: "제0000호",
  address: "가게 주소",
  phone: "00-0000-0000",
  email: "hello@example.com",
  hours: "평일 10:00 – 17:00",
} as const;

/** 리뷰에 함께 고르는 항목. 산 호수는 주문에서 저절로 붙는다. 비우면 별점과 글만 받는다. */
export const reviewFields = [
  { name: "피부 톤", options: ["밝은 편", "중간", "어두운 편"] },
  { name: "마무리감", options: ["보송해요", "촉촉해요", "반짝여요"] },
] as const;
