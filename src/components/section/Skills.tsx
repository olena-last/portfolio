import { useLocale, useTranslations } from "next-intl";
import BasicSection from "@/components/ui/BasicSection";
import SkillRow from "@/components/ui/SkillRow";
import { skills } from "@/data/skills";
import { localize, type Locale } from "@/types";

export default function Skills() {
  const t = useTranslations("sections");
  const locale = useLocale() as Locale;

  return (
    <BasicSection id="skills-section" number="04" title={t("skills")}>
      <div>
        {skills.map((skill) => (
          <SkillRow
            key={skill.title.en}
            title={skill.title[locale]}
            items={skill.items.map((item) => localize(item, locale))}
          />
        ))}
      </div>
    </BasicSection>
  );
}