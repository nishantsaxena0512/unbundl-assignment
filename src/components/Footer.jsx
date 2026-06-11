import "../css/footer.css";
import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer_container">
        <div className="footer_col">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Book a Free Scan</li>
            <li>How it Works</li>
            <li>Range of Aligners</li>
            <li>Aligners vs Braces</li>
            <li>FAQs</li>
          </ul>
        </div>

        <div className="footer_col">
          <h3>Get in Touch Now!</h3>

          <div className="contact_item">
            <span>011-6932-8350</span>
          </div>

          <div className="contact_item">
            <MdEmail />
            <span>support@whistle.in</span>
          </div>
        </div>

        <div className="footer_col">
          <h3>Follow us on</h3>

          <div className="social_icons">
            <FaInstagram />
            <FaFacebookF />
            <FaXTwitter />
          </div>
        </div>

        <div className="footer_col">
          <ul className="policy_links">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}