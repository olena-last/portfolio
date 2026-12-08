import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section id="hero-section" className="section bg-background py-24">
      <div className="page-container">
        <p className="mt-6 text-lg text-text-secondary">{t("tagline")}</p>
        <h1 className="text-5xl font-bold text-foreground">{t("title")}</h1>
        <p className="mt-6 text-lg text-text-secondary">{t("intro")}</p>
        <a
          href="#projects-section"
          className="mt-8 inline-block rounded-full bg-accent px-8 py-3 text-foreground"
        >
          {t("cta")}
        </a>
      </div>
    </section>
  );
}