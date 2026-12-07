import BasicSection from "@/components/ui/BasicSection";
import ExperienceRow from "@/components/ui/ExperienceRow";
import { experience } from "@/data/experience";

export default function Experience() {
    return (
        <BasicSection
            id="experience-section"
            number="02"
            title="Experience"
        >
            <div>
                {experience.map((job) => (
                    <ExperienceRow
                        key={`${job.company}-${job.period}`}
                        period={job.period}
                        role={job.role}
                        company={job.company}
                        description={job.description}
                    />
                ))}
            </div>
        </BasicSection>
    );
}