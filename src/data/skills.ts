import type { Localized, Text } from "@/types";

type SkillGroup = {
    title: Localized;
    items: Text[];          // plain string = same in every language; Localized = translated
};

export const skills: SkillGroup[] = [
    {
        title: {
            en: "Backend Development",
            ko: "백엔드 개발",
            uk: "Бекенд-розробка",
        },
        items: [
            "Java",
            "Spring Framework",
            { en: "REST API Development", ko: "REST API 개발", uk: "Розробка REST API" },
            "MySQL",
            { en: "PHP (working knowledge)", ko: "PHP (실무 활용 가능)", uk: "PHP (робочий рівень)" },
        ],
    },
    {
        title: {
            en: "Frontend Development",
            ko: "프론트엔드 개발",
            uk: "Фронтенд-розробка",
        },
        items: [
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
            "Vue.js",
            "HTML5",
            "CSS3",
            "jQuery",
            { en: "Responsive Web Design", ko: "반응형 웹 디자인", uk: "Адаптивний вебдизайн" },
        ],
    },
    {
        title: {
            en: "Tools & Technologies",
            ko: "도구 및 기술",
            uk: "Інструменти та технології",
        },
        items: ["Git", "GitHub", "Node.js", "npm", "CodeIgniter", "Firstmall", "Figma", "VS Code"],
    },
    {
        title: {
            en: "Additional Knowledge",
            ko: "기타 역량",
            uk: "Додаткові знання",
        },
        items: [
            { en: "E-commerce Platforms", ko: "이커머스 플랫폼", uk: "E-commerce платформи" },
            { en: "Website Maintenance", ko: "웹사이트 유지보수", uk: "Підтримка вебсайтів" },
            { en: "SEO & Web Performance", ko: "SEO 및 웹 성능 최적화", uk: "SEO та оптимізація швидкодії" },
            { en: "API Integration", ko: "API 연동", uk: "Інтеграція API" },
        ],
    },
];