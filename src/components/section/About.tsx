import BasicSection from "@/components/ui/BasicSection";

export default function About() {
    return (
        <BasicSection
            id="about-section"
            number="01"
            title="About"
            layout="sidebar"
        >
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_200px] gap-8 md:gap-12">

                <div className="flex flex-col gap-6">

                    <p className="text-lg md:text-xl text-foreground leading-relaxed">
                        I'm a software developer with a background in Computer Science and professional experience in both backend and frontend development. I enjoy building practical applications, solving technical problems, and creating intuitive user experiences.
                    </p>

                    <div className="flex flex-col gap-4 text-base text-text-secondary">
                        <p>
                            I spent nearly four years at Samsung Electronics Poland, working on enterprise software development, backend functionality, and frontend improvements. Now based in Busan, South Korea, I work on an international e-commerce platform, focusing on frontend development, website customization, and user experience.
                        </p>

                        <p>
                            I'm continuing to expand my knowledge of modern web technologies, particularly React, Next.js, and TypeScript, while building personal projects and exploring new ways to solve technical challenges.
                        </p>
                    </div>

                </div>

                <div className="w-full aspect-4/5 bg-surface-muted rounded-md"></div>

            </div>
        </BasicSection>
    );
}
