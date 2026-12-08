import type { Localized } from "@/types";

type Job = {
    company: string;
    start: string;          // "YYYY-MM" — formatted per language in the component
    end: string | null;     // null = current job → t("experience.current")
    role: Localized;
    description: Localized;
};

export const experience: Job[] = [
    {
        company: "Woodlock TR",
        start: "2025-02",
        end: null,
        role: {
            en: "Marketing Specialist (Web Development & Publishing)",
            ko: "마케팅 전문가 (웹 개발 및 퍼블리싱)",
            uk: "Спеціаліст з маркетингу (веброзробка та верстка)",
        },
        description: {
            en: "Working on an international e-commerce platform, developing and maintaining frontend interfaces, customizing website pages, and improving responsive layouts and user experience.",
            ko: "글로벌 이커머스 플랫폼에서 프론트엔드 인터페이스 개발 및 유지보수, 웹사이트 페이지 커스터마이징, 반응형 레이아웃과 사용자 경험 개선을 담당하고 있습니다.",
            uk: "Працюю над міжнародною e-commerce платформою: розробляю та підтримую фронтенд-інтерфейси, налаштовую сторінки сайту, покращую адаптивну верстку та користувацький досвід.",
        },
    },
    {
        company: "Samsung Electronics Poland",
        start: "2021-03",
        end: "2021-07",
        role: {
            en: "Software Engineer / Java Developer",
            ko: "소프트웨어 엔지니어 / Java 개발자",
            uk: "Інженер-програміст / Java-розробник",
        },
        description: {
            en: "Developed new features for Wormhole Manager using Java and JavaScript. Contributed to the frontend redesign using Vue.js, improving application usability and maintainability.",
            ko: "Java와 JavaScript로 Wormhole Manager의 신규 기능을 개발했습니다. Vue.js 기반 프론트엔드 리디자인에 참여하여 애플리케이션의 사용성과 유지보수성을 개선했습니다.",
            uk: "Розробляла нові функції для Wormhole Manager на Java та JavaScript. Брала участь у редизайні фронтенду на Vue.js, що покращило зручність використання та підтримуваність застосунку.",
        },
    },
    {
        company: "Samsung Electronics Poland2",
        start: "2017-11",
        end: "2021-02",
        role: {
            en: "Junior Java Developer",
            ko: "주니어 Java 개발자",
            uk: "Молодший Java-розробник",
        },
        description: {
            en: "Developed and maintained features for Svace Manager using Java, Spring Framework, JavaScript, and MySQL. Contributed to backend development and API improvements, including an API rewrite that improved performance by approximately 20%. Mentored interns and supported their onboarding.",
            ko: "Java, Spring Framework, JavaScript, MySQL을 사용해 Svace Manager의 기능을 개발하고 유지보수했습니다. 백엔드 개발과 API 개선에 참여했으며, API 재작성을 통해 성능을 약 20% 향상시켰습니다. 인턴 멘토링과 온보딩을 지원했습니다.",
            uk: "Розробляла та підтримувала функціонал Svace Manager на Java, Spring Framework, JavaScript і MySQL. Брала участь у розробці бекенду та вдосконаленні API, зокрема в переписуванні API, що підвищило продуктивність приблизно на 20%. Менторила стажерів і допомагала з їхнім онбордингом.",
        },
    },
    {
        company: "SmartUA",
        start: "2016-07",
        end: "2016-09",
        role: {
            en: "Android Developer Intern",
            ko: "Android 개발 인턴",
            uk: "Стажерка з Android-розробки",
        },
        description: {
            en: "Developed an Android demo application as part of the development team, gaining practical experience in mobile application development.",
            ko: "개발팀의 일원으로 Android 데모 애플리케이션을 개발하며 모바일 애플리케이션 개발 실무 경험을 쌓았습니다.",
            uk: "У складі команди розробників створила демо-застосунок для Android і здобула практичний досвід розробки мобільних застосунків.",
        },
    },
];