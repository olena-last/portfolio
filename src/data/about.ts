import type { Localized } from "@/types";

type About = {
    lead: Localized;
    paragraphs: Localized[];
};

export const about: About = {
    lead: {
        en: "I'm a software developer with a background in Computer Science and professional experience in both backend and frontend development. I enjoy building practical applications, solving technical problems, and creating intuitive user experiences.",
        ko: "컴퓨터공학을 전공하고 백엔드와 프론트엔드 개발 실무 경험을 갖춘 소프트웨어 개발자입니다. 실용적인 애플리케이션을 만들고, 기술적인 문제를 해결하며, 직관적인 사용자 경험을 만드는 일을 좋아합니다.",
        uk: "Я розробниця програмного забезпечення з освітою в галузі комп'ютерних наук і професійним досвідом як у бекенд-, так і у фронтенд-розробці. Мені подобається створювати практичні застосунки, розв'язувати технічні задачі та робити інтуїтивно зрозумілі інтерфейси.",
    },
    paragraphs: [
        {
            en: "I spent nearly four years at Samsung Electronics Poland, working on enterprise software development, backend functionality, and frontend improvements. Now based in Busan, South Korea, I work on an international e-commerce platform, focusing on frontend development, website customization, and user experience.",
            ko: "삼성전자 폴란드에서 약 4년간 엔터프라이즈 소프트웨어 개발, 백엔드 기능 구현, 프론트엔드 개선 업무를 담당했습니다. 현재는 부산에서 글로벌 이커머스 플랫폼의 프론트엔드 개발, 웹사이트 커스터마이징, 사용자 경험 개선에 집중하고 있습니다.",
            uk: "Майже чотири роки я працювала в Samsung Electronics Poland над розробкою корпоративного програмного забезпечення, бекенд-функціоналом і покращенням фронтенду. Зараз я живу в Пусані (Південна Корея) і працюю над міжнародною e-commerce платформою, зосереджуючись на фронтенд-розробці, кастомізації сайту та користувацькому досвіді.",
        },
        {
            en: "I'm continuing to expand my knowledge of modern web technologies, particularly React, Next.js, and TypeScript, while building personal projects and exploring new ways to solve technical challenges.",
            ko: "React, Next.js, TypeScript를 중심으로 최신 웹 기술에 대한 지식을 넓혀 가고 있으며, 개인 프로젝트를 만들면서 기술적인 문제를 해결하는 새로운 방법을 탐구하고 있습니다.",
            uk: "Я продовжую поглиблювати знання сучасних вебтехнологій, зокрема React, Next.js і TypeScript, створюю власні проєкти та шукаю нові способи розв'язання технічних задач.",
        },
    ],
};