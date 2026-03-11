function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <div className="footer-brand">
                    <h3 className="footer-logo">
                        Sniper<span>Think</span>
                    </h3>
                    <p className="footer-tagline">
                        AI-Driven Automation for Teams
                    </p>
                </div>

                <div className="footer-links">
                    <a href="https://www.sniperthink.com/" target="_blank" rel="noopener noreferrer">
                        Visit Website
                    </a>
                    <a href="https://calendly.com/admin-sniperthink/walk-through-for-demos" target="_blank" rel="noopener noreferrer">
                        Book a Demo
                    </a>
                </div>

                <div className="footer-divider" />

                <p className="footer-copyright">
                    &copy; {new Date().getFullYear()} SniperThink. Strategy Flow Section — Built for
                    the hiring assignment.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
