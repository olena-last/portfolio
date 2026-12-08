// Projects.tsx
import { useLocale, useTranslations } from "next-intl";
import BasicSection from "@/components/ui/BasicSection";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";
import type { Locale } from "@/types";

export default function Projects() {
  const t = useTranslations("sections");
  const locale = useLocale() as Locale;

  return (
    <BasicSection id="projects-section" number="03" title={t("projects")} layout="stacked">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            title={project.title[locale]}
            description={project.description[locale]}
            image={project.image}
            technologies={project.technologies}
            link={project.link}
          />
        ))}
      </div>
    </BasicSection>
  );
}