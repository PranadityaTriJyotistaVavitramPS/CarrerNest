import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer-root">
      <div className="footer-container">
        <div className="grid footer-grid">
          <div className="footer-company-info">
            <img
              src="/images/Logo-CareerNest.svg"
              alt="CareerNest Logo"
              className="footer-logo"
            />
            <p className="footer-company-description">
              CareerNest connects talented professionals with exceptional opportunities through innovative job fairs and career events.
            </p>
            <div className="footer-social-links">
              <a href="#" className="footer-social-icon">
                <Facebook size={20} />
              </a>
              <a href="#" className="footer-social-icon">
                <Twitter size={20} />
              </a>
              <a href="#" className="footer-social-icon">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-quick-links">
            <h3 className="footer-quick-links-title">Quick Links</h3>
            <ul className="footer-quick-links-list">
              <li>
                <Link to="/" className="footer-quick-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="footer-quick-link">
                  Job Opportunities
                </Link>
              </li>
              <li>
                <Link to="/events" className="footer-quick-link">
                  Event Schedule
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-quick-link">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact-info">
            <h3 className="footer-contact-info-title">Contact Info</h3>
            <ul className="footer-contact-info-list">
              <li className="footer-contact-item">
                <Mail size={16} className="footer-contact-icon" />
                <span className="footer-contact-text">gedearisudana16@gmail.com</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} className="footer-contact-icon" />
                <span className="footer-contact-text">+62 81575002235</span>
              </li>
              <li className="footer-contact-item">
                <MapPin size={16} className="footer-contact-icon" />
                <span className="footer-contact-text">Perumahan Jangli Permai, JL Yupiter VI Blok G no 31</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-text">
            © {new Date().getFullYear()} CareerNest. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
