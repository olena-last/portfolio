import type { Localized } from "@/types";

type Project = {
    slug: string;           // stable id — React key, and later /projects/[slug] pages
    image: string;
    technologies: string[];
    link?: string;
    title: Localized;
    description: Localized;
};

export const projects: Project[] = [
    {
        slug: "portfolio",
        image: "/images/projects/portfolio.png",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        title: {
            en: "Portfolio Website",
            ko: "포트폴리오 웹사이트",
            uk: "Сайт-портфоліо",
        },
        description: {
            en: "Personal developer portfolio built with Next.js and TypeScript, featuring responsive layouts and reusable components.",
            ko: "Next.js와 TypeScript로 제작한 개인 개발자 포트폴리오로, 반응형 레이아웃과 재사용 가능한 컴포넌트로 구성되어 있습니다.",
            uk: "Особисте портфоліо розробниці, створене на Next.js і TypeScript, з адаптивною версткою та компонентами для повторного використання.",
        },
    },
    {
        slug: "ecommerce",
        image: "/images/projects/ecommerce.png",
        technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
        title: {
            en: "E-commerce Platform",
            ko: "이커머스 플랫폼",
            uk: "E-commerce платформа",
        },
        description: {
            en: "An international e-commerce platform focused on bringing Korean products to customers worldwide.",
            ko: "한국 상품을 전 세계 고객에게 선보이는 글로벌 이커머스 플랫폼입니다.",
            uk: "Міжнародна e-commerce платформа, що робить корейські товари доступними для покупців з усього світу.",
        },
    },
];