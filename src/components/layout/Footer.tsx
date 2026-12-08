import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer id="footer-section" className="bg-(--inversed-background) text-text-on-dark-muted">
      <div className="page-container flex flex-col gap-3 py-6 text-sm md:flex-row md:items-center md:justify-between">
        <p>{t("copyright", { year: new Date().getFullYear() })}</p>

        <a href="#hero-section" className="flex items-center gap-2 hover:text-white transition-colors duration-200">
          {t("backToTop")}
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}