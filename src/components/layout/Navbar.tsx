
export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 flex h-16 md:h-20 items-center border-b border-hairline bg-background">
            <div className="page-container flex items-center justify-between">
                <a
                    href="#hero-section"
                    className="hidden md:block text-lg font-semibold text-foreground"
                    aria-label="Home"
                >
                    Olena Lastivka
                </a>

                <nav id="navbar" aria-label="Main navigation" className="w-full md:w-auto">
                    <ul className="flex items-center justify-between md:justify-end gap-2 sm:gap-4 md:gap-8 text-xs sm:text-sm md:text-base">
                        <li><a href="#about-section">About</a></li>
                        <li><a href="#experience-section">Experience</a></li>
                        <li><a href="#projects-section">Projects</a></li>
                        <li><a href="#skills-section">Skills</a></li>
                        <li>
                            <a
                                href="#contact-section"
                                className="inline-block rounded-full border border-accent px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 hover:bg-accent transition-colors"
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
