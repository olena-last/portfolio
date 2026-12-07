export default function Footer() {
    return (
        <footer
            id="footer-section"
            className="footer bg-(--inversed-background) text-text-on-dark-muted"
        >
            <div className="page-container flex items-center justify-between py-6">
                <p>
                    &copy; {new Date().getFullYear()} Olena Lastivka.
                    Designed and built by me.
                </p>

                <a
                    href="#top"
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