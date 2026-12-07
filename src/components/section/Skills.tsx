import BasicSection from "@/components/ui/BasicSection";
import SkillRow from "@/components/ui/SkillRow";
import { skills } from "@/data/skills";

export default function Skills() {
    return (
        <BasicSection
            id="skills-section"
            number="04"
            title="Skills"
        >
            <div>
                {skills.map((skill) => (
                    <SkillRow
                        key={skill.title}
                        title={skill.title}
                        items={skill.items}
                    />
                ))}
            </div>
        </BasicSection>
    );
}