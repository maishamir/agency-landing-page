import logo from "../../assets/images/logo.svg";
import fbLogo from "../../assets/images/icon-facebook.svg";
import instaLogo from "../../assets/images/icon-instagram.svg";
import twitterLogo from "../../assets/images/icon-twitter.svg";
import pinLogo from "../../assets/images/icon-pinterest.svg";

function Footer() {
  return (
    <footer className="footer">
      <img src={logo} alt="sunnyside logo" />
      <ul className="footer__link">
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

      <li className="footer__logos">
        <li className="footer__logo">
          <a href="https://facebook.com">
            <img src={fbLogo} alt="facebook" />
          </a>
        </li>
        <li className="footer__logo">
          <a href="https://instagram.com">
            <img src={instaLogo} alt="instagram" />
          </a>
        </li>
        <li className="footer__logo">
          <a href="https://x.com">
            <img src={twitterLogo} alt="twitter/x" />
          </a>
        </li>
        <li className="footer__logo">
          <a href="https://pinterest.com">
            <img src={pinLogo} alt="pinterest" />
          </a>
        </li>
      </li>
    </footer>
  );
}

export default Footer;
