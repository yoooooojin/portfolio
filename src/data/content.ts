// ─────────────────────────────────────────────────────────────
//  포트폴리오의 모든 글 내용은 이 파일에서 수정하면 됩니다.
//  이미지를 넣으려면 public/images 폴더에 파일을 넣고
//  경로를 "/images/파일이름.png" 처럼 적어주세요.
// ─────────────────────────────────────────────────────────────

import type { ProjectDetail } from "./types";
import highlite from "./details/highlite";
import sookwalk from "./details/sookwalk";
import swapclass from "./details/swapclass";
import shhpoil from "./details/shhpoil";

export const profile = {
  name: "Yoojin Song",
  initials: "YS",
  role: "Backend Developer",
  headline: "I build the parts you don't see.",
  email: "nijoooy@gmail.com",
  // 프로필 사진: 예) "/images/profile.jpg" — 비워두면 이니셜 박스가 보여요
  photo: "",
  links: {
    github: "https://github.com/yoooooojin",
    blog: "https://youjeans.tistory.com",
  },
};

// 첫 화면 소개 문장. **굵게** 표시한 부분은 진하게 나와요.
export const heroIntro =
  "숙명여자대학교에서 컴퓨터과학을 전공하는 **백엔드 개발자**입니다. LLM을 쓰는 서비스에서 **모델 호출을 병렬로 처리하고, 모델이 느리거나 멈춰도 서비스가 계속 동작하도록** 만드는 일에 관심이 있습니다.";

// About 섹션 문단들 (**굵게** 사용 가능)
export const about = [
  "안녕하세요! **숙명여자대학교 컴퓨터과학전공** 송유진입니다. 지금은 **LLM과 에이전트를 쓰는 서비스의 백엔드**에 집중하고 있습니다.",
  "강의자료의 필기를 분석해 시험 문제를 만드는 멀티 에이전트 서비스, 걸음 수 목표와 단과대 랭킹을 담은 산책 앱, 수강신청 강의 교환 플랫폼을 팀원들과 함께 만들었습니다. 최근에는 안 본 회차의 스포일러만 가려 주는 크롬 확장 에이전트 **쉿스포(Shhpoil)**로 해커톤에서 우승했습니다. 구름(goorm) 인턴십에서는 개발 중인 게임의 QA로 시작해, 맡은 기능의 이슈를 직접 고쳐 PR로 반영하는 데까지 역할을 넓혔습니다.",
  "협업과 코드 리뷰를 통해 **팀과 함께 성장하는 것**을 좋아합니다. 최근에 주로 사용한 기술은 다음과 같습니다.",
];

export const skills = [
  "Java · Kotlin",
  "Spring Boot",
  "Python · FastAPI",
  "TypeScript · React",
  "PostgreSQL · MySQL",
  "Oracle",
];

export const certs = ["정보처리기사", "SQLD", "ADsP", "TOEIC 930"];

export type Job = {
  tab: string; // 왼쪽 탭에 보이는 짧은 이름
  title: string;
  org: string;
  range: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    tab: "Hackathon",
    title: "Track 1 Winner",
    org: "TRILLION AGENT AI HACKATHON 2026",
    range: "2026.11",
    points: [
      "안 본 회차의 스포일러만 가리는 크롬 확장 에이전트 ‘쉿스포(Shhpoil)’로 Track 1 우승",
      "2인 팀에서 에이전트의 관찰 · 행동 · 학습 단계(크롬 확장) 담당, 판단 엔진은 팀원 담당",
      "판단 엔진이 응답하지 않으면 키워드 방식으로 대신 가리고, 엔진이 돌아오면 자동 복귀하도록 구성",
    ],
  },
  {
    tab: "Research Project",
    title: "Researcher",
    org: "Industry–Academia Project",
    range: "2026.09 — Present",
    points: [
      "패션 동일 상품 검색 연구에서 텍스트 파트 담당",
      "Qwen3-VL로 상품 속성과 서술을 생성해 BGE-M3로 임베딩하고 이미지 검색과 결합, test에서 mAP@10 +4.0%p (95% 구간 +2.0~+6.1%p)",
      "프롬프트에 데이터셋 라벨을 주면 일치율이 올라 보였지만, 달라진 사진이 모두 틀린 라벨을 따라 쓴 경우임을 확인하고 라벨 제거",
      "속성은 필터로 쓰면 정답을 5~22% 잃어, 점수(가산점)로 쓰도록 설계",
      "설정은 dev에서만 고르고 test는 1회 평가, 이미지 모델 대조군과 95% 구간으로 효과 검증",
      "연구 결과를 정리한 논문(공동 저자)이 KSC 2026에 게재 예정",
    ],
  },
  {
    tab: "SOLUX",
    title: "Backend Developer",
    org: "SOLUX · 중앙동아리",
    range: "2026.03 — Present",
    points: [
      "기획 · 디자인 · 프론트엔드 · 백엔드가 모여 서비스를 만드는 중앙동아리",
      "Spring Boot 기반 AI 스터디 서비스에서 학습 화면 기능과 졸음 감지 AI 기능 담당",
      "앞선 프로젝트 SwapClass(강의 교환 플랫폼)에서는 프론트엔드 개발",
    ],
  },
  {
    tab: "goorm",
    title: "Fullstack Engineer Intern",
    org: "goorm",
    range: "2026.02 · Strategy Force",
    points: [
      "개발 중인 게임을 한 달간 직접 플레이하며 QA 수행",
      "여러 곳에 중복 보고된 이슈를 팀원들과 기능별로 분류하고, 중복 · 재확인 · 완료 기준을 정해 Notion 이슈 트래커로 정리",
      "QA 이후 레포 권한을 받아, 맡은 기능의 이슈를 구름 Arkain(AI 코딩 플랫폼)으로 직접 수정하고 PR로 반영",
    ],
  },
  {
    tab: "ALGOS",
    title: "Member",
    org: "ALGOS",
    range: "2025.03 — Present",
    points: [
      "C++ 알고리즘 동아리의 주차별 정기 스터디 참여",
      "맡은 주차에 알고리즘 주제를 발표하고 문제 5개를 골라 함께 풀이",
      "방학 세미나 발표와 캠프(일주일간 하루 3문제) 참여",
    ],
  },
];

export type Project = {
  slug: string; // 상세 페이지 주소: /projects/slug
  detail?: ProjectDetail; // 상세 페이지 내용 (src/data/details/). 없으면 카드는 GitHub로 연결돼요
  name: string;
  description: string;
  role: string;
  tech: string[];
  repo: string;
  demo?: string; // 배포된 데모 주소가 있으면 적어주세요
  image?: string; // 스크린샷: 예) "/images/highlite.png" — 없으면 색 타일
  tile: "gray" | "blue" | "green"; // 스크린샷이 없을 때 타일 색
  overline?: string; // 카드 위 작은 파란 글씨 (없으면 "Featured Project")
};

export const projects: Project[] = [
  {
    slug: "highlite",
    detail: highlite,
    name: "Highlite",
    description:
      "강의자료 PDF에 표시한 형광펜과 필기를 분석해 시험 문제를 자동으로 만들어 주는 멀티 에이전트 서비스입니다.",
    role: "중요도 분석 에이전트 · 백엔드 기반 설계 · UI",
    tech: ["FastAPI", "PostgreSQL", "LangChain", "GPT", "Streamlit"],
    repo: "https://github.com/yoooooojin/Highlite-Backend",
    image: "/images/highlite.png",
    tile: "gray",
  },
  {
    slug: "shhpoil",
    detail: shhpoil,
    name: "Shhpoil",
    description:
      "내가 본 회차까지만 보여주는 스포일러 판정 에이전트입니다. 유튜브 · X에서 안 본 회차 내용만 가려 주는 크롬 확장으로, TRILLION AGENT AI HACKATHON 2026 Track 1 우승작입니다.",
    role: "에이전트의 관찰 · 행동 · 학습 단계 · 크롬 확장",
    tech: ["JavaScript", "Chrome MV3", "Python", "Zoro-1"],
    repo: "https://github.com/yoooooojin/shhpoil",
    image: "/images/shhpoil.png",
    tile: "gray",
    overline: "Track 1 Winner · AI Hackathon 2026",
  },
  {
    slug: "sookwalk",
    detail: sookwalk,
    name: "SookWalk",
    description:
      "걸음 수 목표와 단과대 · 학과 대항 랭킹으로 꾸준히 걷도록 돕는 숙명여대생 전용 산책 앱입니다.",
    role: "걸음 수 측정 · Firestore 동기화 · 목표 · 지도",
    tech: ["Kotlin", "Jetpack Compose", "Firebase", "Google Maps API"],
    repo: "https://github.com/yoooooojin/sookwalk-android",
    image: "/images/sookwalk.png",
    tile: "green",
  },
  {
    slug: "swapclass",
    detail: swapclass,
    name: "SwapClass",
    description:
      "조건이 맞는 상대를 자동으로 추천하고 실시간 채팅으로 교환을 돕는 수강신청 강의 교환 플랫폼입니다.",
    role: "프론트엔드 · 프로젝트 기반 설정",
    tech: ["React", "TypeScript", "TanStack Query"],
    repo: "https://github.com/yoooooojin/31th_1_songwalks_swapclass_front",
    image: "/images/swapclass.png",
    tile: "blue",
  },
];

export const contact = {
  heading: "Get In Touch",
  text: "백엔드 · AI 에이전트 개발 인턴십이나 신입 포지션을 찾고 있습니다. 궁금한 점이 있거나 이야기를 나누고 싶다면 편하게 연락 주세요.",
};
