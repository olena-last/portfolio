import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-50 flex h-16 md:h-20 items-center border-b border-hairline bg-background">
      <div className="page-container flex items-center justify-between gap-4">
        <a href="#hero-section" className="hidden md:block text-lg font-semibold text-foreground" aria-label={t("home")}>
          Olena Lastivka
        </a>

        <div className="flex w-full md:w-auto items-center gap-3 md:gap-8">
          <nav id="navbar" aria-label={t("mainNavigation")} className="flex-1 md:flex-none">
            <ul className="flex items-center justify-between md:justify-end gap-2 sm:gap-4 md:gap-8 text-xs sm:text-sm md:text-base">
              <li><a href="#about-section">{t("about")}</a></li>
              <li><a href="#experience-section">{t("experience")}</a></li>
              <li><a href="#projects-section">{t("projects")}</a></li>
              <li><a href="#skills-section">{t("skills")}</a></li>
              <li>
                <a href="#contact-section" className="inline-block rounded-full border border-accent px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 hover:bg-accent transition-colors">
                  {t("contact")}
                </a>
              </li>
            </ul>
          </nav>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}