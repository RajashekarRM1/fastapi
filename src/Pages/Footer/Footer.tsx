import "./Footer.css";
import { FaPhoneAlt, FaEnvelope, FaFacebookF, FaYoutube, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import logo from "../../assets/logo.svg"; 

export default function Footer() {
  return (
    <footer className="footer-wrapper">

      <div className="footer-container">

        <div className="footer-col footer-brand">
          <img src={logo} alt="Zolo Logo" className="footer-logo" />

          <h3 className="footer-title">Corporate Office</h3>

          <p>RM1 Coders Hub Software Solutions,</p>
          <p>Sky city building 8th floor </p>
          <p>Gachibowli, Hyderabad</p>
          <p>India - 5000032</p>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">Product</h3>
          <p>FAQs</p>
          <p>Scholar FAQs</p>
          <p>How it Works</p>
          <p>List Your Property</p>
          <p>Zo-Club</p>
          <p>Amenities</p>
          <p>Testimonials</p>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">Company</h3>
          <p>About Us</p>
          <p>Careers</p>
          <p>Contact Us</p>
          <p>Blog</p>
          <p>Privacy Policy</p>
          <p>T&C</p>
          <p>Disclaimers</p>
          <p>Sitemap</p>
          <p>Why Choose Zolo</p>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">Contact Us</h3>

          <p className="footer-contact">
            <FaPhoneAlt /> +91 8247582810
          </p>

          <p className="footer-contact">
            <FaEnvelope /> info@rm1codershub.com
          </p>

          <h3 className="footer-title" style={{ marginTop: "20px" }}>
            Stay In Touch
          </h3>

          <div className="footer-social">
            <FaFacebookF />
            <FaYoutube />
            <FaLinkedinIn />
            <FaInstagram />
          </div>
        </div>

        <div className="footer-col footer-qr">
          <h3 className="footer-title qr-title">
            Scan the QR <br /> to install the app!
          </h3>

          <img src="/installation/qr.jpg" alt="QR Code" className="qr-image"/>

        </div>

      </div>

    </footer>
  );
}
