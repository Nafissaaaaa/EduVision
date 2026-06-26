import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">

            <div className="footer-brand">
              <a href="#" className="footer-logo">
                Edu<span className="logo-accent">Vision</span>
              </a>
              <p>
                Empowering learners in Algeria and worldwide with high-quality,
                accessible online education. Build skills that matter, at your own pace.
              </p>
              <div className="social-links">
                <a href="#" aria-label="Facebook"><FaFacebookF /></a>
                <a href="#" aria-label="Twitter"><FaTwitter /></a>
                <a href="#" aria-label="Instagram"><FaInstagram /></a>
                <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
                <a href="#" aria-label="YouTube"><FaYoutube /></a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Our Team</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Courses</h4>
              <ul>
                <li><a href="#courses">UI & UX Design</a></li>
                <li><a href="#courses">Web Development</a></li>
                <li><a href="#courses">Data Science</a></li>
                <li><a href="#courses">Digital Marketing</a></li>
                <li><a href="#courses">View All Courses</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Support</h4>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Cookie Policy</a></li>
                <li><a href="#join-us">Contact Us</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <ul className="contact-list">
                <li>📍 123 Learning St, Algiers, Algeria</li>
                <li>📞 +20 100 000 0000</li>
                <li>✉️ support@eduvision.dz</li>
                <li>🕐 Mon – Fri: 9am – 6pm</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 EduVision. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
