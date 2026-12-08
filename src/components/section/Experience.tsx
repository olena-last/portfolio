import { useFormatter, useLocale, useTranslations } from "next-intl";
import BasicSection from "@/components/ui/BasicSection";
import ExperienceRow from "@/components/ui/ExperienceRow";
import { experience } from "@/data/experience";
import type { Locale } from "@/types";

export default function Experience() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const format = useFormatter();

  // "2025-02" → "Feb 2025" / "2025년 2월" / "лют. 2025 р."
  const month = (ym: string) =>
    format.dateTime(new Date(`${ym}-01`), { year: "numeric", month: "short", timeZone: "UTC" });

  return (
    <BasicSection id="experience-section" number="02" title={t("sections.experience")}>
      <div>
        {experience.map((job) => (
          <ExperienceRow
            key={`${job.company}-${job.start}`}
            period={`${month(job.start)} – ${job.end ? month(job.end) : t("experience.current")}`}
            role={job.role[locale]}
            company={job.company}
            description={job.description[locale]}
          />
        ))}
      </div>
    </BasicSection>
  );
}