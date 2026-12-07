
export default function Footer() {
    return (
        <footer
            id="footer-section"
            className="bg-(--inversed-background) text-text-on-dark-muted"
        >
            <div className="page-container flex flex-col gap-3 py-6 text-sm md:flex-row md:items-center md:justify-between">
                <p>
                    &copy; {new Date().getFullYear()} Olena Lastivka.
                    Designed and built by me.
                </p>

                <a
                    href="#hero-section"
                    className="flex items-center gap-2 hover:text-white transition-colors duration-200"
                    aria-label="Back to top"
                >
                    Back to Top
                    <span aria-hidden="true">↑</span>
                </a>
            </div>
        </footer>
    );
}
