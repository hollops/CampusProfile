function LandingFooter() {
  return (
    <footer className="landing-footer">
      <a className="footer-brand" href="#top">
        <span className="brand-icon">▸</span>
        <span>CampusProfile</span>
      </a>
      <p>
        A next-generation student management ecosystem designed for modern educational institutions. Built for speed, security, and student success.
      </p>

      <div className="social-links" aria-label="Social links">
        <span>⌁</span>
        <span>◉</span>
        <span>✉</span>
      </div>

      <div className="footer-links">
        <div>
          <h4>Product</h4>
          <a href="#features">Features</a>
          <a href="#integrations">Integrations</a>
          <a href="#security">Security</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="#about">About Us</a>
          <a href="#careers">Careers</a>
          <a href="#blog">Blog</a>
        </div>
        <div>
          <h4>Legal</h4>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#cookies">Cookie Policy</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 CampusProfile University Systems. All rights reserved.</p>
        <div>
          <a href="#support">Support</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default LandingFooter;
