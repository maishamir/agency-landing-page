import "./Footer.scss";
import Logo from "../../assets/images/logo.svg?react";
import FbLogo from "../../assets/images/icon-facebook.svg?react";
import InstaLogo from "../../assets/images/icon-instagram.svg?react";
import TwitterLogo from "../../assets/images/icon-twitter.svg?react";
import PinLogo from "../../assets/images/icon-pinterest.svg?react";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__logo-container">
        <svg width="124" height="24" xmlns="http://www.w3.org/2000/svg">
          <Logo
            width={124}
            height={24}
            fill="currentColor"
            className="footer__logo"
          />
        </svg>
        <ul className="footer__links">
          <li className="footer__item">
            <a href="#">About</a>
          </li>
          <li className="footer__item">
            <a href="#">Services</a>
          </li>
          <li className="footer__item">
            <a href="#">Projects</a>
          </li>
        </ul>
      </div>

      <li className="footer__socialLinks">
        <li className="footer__link">
          <a href="https://facebook.com">
            <FbLogo className="footer__socialLogo"/>
          </a>
        </li>
        <li className="footer__link">
          <a href="https://instagram.com">
            <InstaLogo className="footer__socialLogo"/>
          </a>
        </li>
        <li className="footer__link">
          <a href="https://x.com">
            <TwitterLogo className="footer__socialLogo"/>
          </a>
        </li>
        <li className="footer__link">
          <a href="https://pinterest.com">
            <PinLogo className="footer__socialLogo"/>
          </a>
        </li>
      </li>
    </footer>
  );
}

export default Footer;
