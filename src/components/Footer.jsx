import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <BookOpen size={24} />
              <span>BookVault</span>
            </div>
            <p className="footer-tagline">Professional library management reimagined for the modern era</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/">Library</Link>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <p>info@bookvault.com</p>
            <p>+1 (555) 123-4567</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 BookVault. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};


export default Footer;