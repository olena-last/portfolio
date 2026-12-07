
import BasicSection from "@/components/ui/BasicSection";

export default function Contact() {
    return (
        <BasicSection
            id="contact-section"
            number="05"
            title="Contact"
            layout="stacked"
            background="var(--inversed-background)"
            foreground="var(--inversed-foreground)"
            titleLayout="inline"
        >
            <div className="flex flex-col gap-8">
                <h2>
                    Have a project or a role in
                    <br />
                    mind? Let's talk!
                </h2>

                {/* Email CTA */}
                <a
                    href="mailto:olenalastivka93@gmail.com"
                    className="text-2xl md:text-4xl font-medium text-text-on-dark-muted hover:text-white transition-colors duration-200 w-fit"
                >
                    Get in touch <span aria-hidden="true">↗</span>
                </a>

                {/* Social and CV links */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-text-on-dark-muted">
                    <a
                        href="https://github.com/olena-last"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/olena-lastivka-5805a7161/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        Résumé (PDF)
                    </a>
                </div>
            </div>
        </BasicSection>
    );
}
