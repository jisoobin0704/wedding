/**
 * Wedding Invitation Configuration
 *
 * 이 파일에서 청첩장의 모든 정보를 수정할 수 있습니다.
 * 이미지는 설정이 필요 없습니다. 아래 폴더에 순번 파일명으로 넣으면 자동 감지됩니다.
 *
 * 이미지 폴더 구조 (파일명 규칙):
 *   images/hero/1.jpg      - 메인 사진 (1장, 필수)
 *   images/story/1.jpg, 2.jpg, ...  - 스토리 사진들 (순번, 자동 감지)
 *   images/gallery/1.jpg, 2.jpg, ... - 갤러리 사진들 (순번, 자동 감지)
 *   images/location/1.jpg  - 약도/지도 이미지 (1장)
 *   images/og/1.jpg        - 카카오톡 공유 썸네일 (1장)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: false,  // 초대장 열기 화면 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  groom: {
    name: "김지수",
    nameEn: "Jisoo",
    father: "김진학",
    mother: "서정민",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "이수빈",
    nameEn: "Soobin",
    father: "이원식",
    mother: "김영자",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2026-07-04",
    time: "11:00",
    venue: "춘천 스카이컨벤션웨딩",
    hall: "스카이홀 4층",
    address: "춘천시 동면 춘천순환로 770",
    mapLinks: {
      kakao: "https://kko.to/nJ7O4MiISa",
      naver: "https://naver.me/5BcF56FV"
    }
  },

  // ── 인사말 ──
  greeting: {
    title: "소중한 분들을 초대합니다",
    content: "우연으로 시작된 소중한 인연이\n이제는 필연이 되어 하나가 되려 합니다.\n\n저희의 새로운 시작을\n축복해 주시면 감사하겠습니다."
  },

  // ── 우리의 이야기 ──
  story: {
    title: "우리의 이야기",
    content: "서로 다른 길을 걷던 두 사람이\n하나의 길을 함께 걷게 되었습니다.\n\n여러분을 소중한 자리에 초대합니다."
  },

  // ── 오시는 길 ──
  // (mapLinks는 wedding 객체 내에 포함)

  // ── 마음 전하실 곳 ──
  accounts: {
    groom: [
      { role: "신랑", name: "김지수", bank: "신한", number: "110-398-343032" },
      { role: "아버지", name: "김진학", bank: "농협", number: "210-02-163370" },
      { role: "어머니", name: "서정민", bank: "농협", number: "307088-51-251378" }
    ],
    bride: [
      { role: "신부", name: "이수빈", bank: "우리", number: "1002-855-128176" },
      { role: "아버지", name: "이원식", bank: "농협", number: "840-12-001622" },
      { role: "어머니", name: "김영자", bank: "농협", number: "352-1297-4011-23" }
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  meta: {
    title: "신랑 ♥ 신부 결혼합니다",
    description: "2026년 7월 4일, 소중한 분들을 초대합니다."
  }
};
