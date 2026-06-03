import { Link } from "react-router-dom";
import "../Styles/footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      {/* ===== CENTER RED SOCIAL BAR ===== */}
      <div className="footer-social">
        <img src="/icons/facebook.png" alt="fb" />
        <img src="/icons/twitter.png" alt="tw" />
        <img src="/icons/instagram.png" alt="ig" />
        <img src="/icons/linkedin.png" alt="ln" />
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="footer-inner">

        {/* LOGO */}
        <h2 className="footer-logo">
          Malhar<span>Infotech</span>
        </h2>

        {/* LINKS */}
        <ul className="footer-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/hiring">Career</Link></li>
          <li><Link to="/ad">Proposal</Link></li>
          
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {/* ===== CONTACT INFO (FIXED STRUCTURE) ===== */}
        <div className="footer-contact">

          {/* LOCATION */}
          <div className="contact-block">
            <img src="/icons/location.png" alt="location" />
            <div className="contact-text">
              <p>Pune, 331, Shreeyash, Mayuresh Hsg. Soc. Katraj, Pune, Maharashtra, India</p>
              <p>Plot No 279, Sector No 23, Juinagar West, Navi Mumbai – 400705</p>
            </div>
          </div>

          {/* PHONE */}
          <div className="contact-block center">
            <img src="/icons/call.png" alt="call" />
            <p>+91 9762628065</p>
          </div>

          {/* EMAIL */}
          <div className="contact-block">
            <img src="/icons/mail.png" alt="email" />
            <div className="contact-text">
              <p>services@malharinfotech.com</p>
              <p>malhardigiinfotech@gmail.com</p>
            </div>
          </div>

        </div>
      </div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="footer-bottom">
        <p>© {year} MalharInfotech. All Rights Reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;
