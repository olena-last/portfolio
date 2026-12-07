import BasicSection from "@/components/ui/BasicSection";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
    return (
        <BasicSection
            id="projects-section"
            number="03"
            title="Projects"
            layout="stacked"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        {...project}
                    />
                ))}
            </div>
        </BasicSection>
    );
}