
import { useTranslations } from "next-intl";
import BasicSection from "@/components/ui/BasicSection";

export default function Contact() {
    const t = useTranslations();

    return (
        <BasicSection
            id="contact-section"
            number="05"
            title={t("sections.contact")}
            layout="stacked"
            background="var(--inversed-background)"
            foreground="var(--inversed-foreground)"
            titleLayout="inline"
        >
            <div className="flex flex-col gap-8">
                <h2 className="max-w-xl">{t("contact.heading")}</h2>

                {/* Email CTA */}
                <a href="mailto:olenalastivka93@gmail.com" className="...">
                    {t("contact.cta")} <span aria-hidden="true">↗</span>
                </a>

                {/* Social and CV links */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-text-on-dark-muted">
                    <a
                        href="https://github.com/olena-last"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        {t("contact.github")}
                    </a>

                    <a
                        href="https://www.linkedin.com/in/olena-lastivka-5805a7161/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        {t("contact.linkedin")}
                    </a>

                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        {t("contact.resume")}
                    </a>
                </div>
            </div>
        </BasicSection>
    );
}
