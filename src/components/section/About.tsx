import BasicSection from "@/components/ui/BasicSection";

export default function About() {
    return (
        <BasicSection
            id="about-section"
            number="01"
            title="About"
            layout="sidebar"
        >
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.3fr)_minmax(220px,0.8fr)] gap-8 md:gap-12">

                <div className="flex flex-col gap-6">

                    <p className="text-lg md:text-xl text-foreground leading-relaxed">
                        I work across both sides of a Korean e-commerce platform...
                    </p>

                    <div className="flex flex-col gap-4 text-base text-text-secondary">
                        <p>
                            Your second paragraph goes here.
                        </p>

                        <p>
                            Your third paragraph goes here.
                        </p>
                    </div>

                </div>

                <div className="w-full max-w-70 aspect-4/5 bg-surface-muted rounded-md">
                </div>

            </div>
        </BasicSection>
    );
}
