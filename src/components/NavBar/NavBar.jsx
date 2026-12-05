import logo from "../../assets/images/logo.svg";
import "./NavBar.scss";
import hamburger from "../../assets/images/icon-hamburger.svg"

function NavBar() {
  return (
    <header className="navbar">
      <img src={logo} alt="sunnyside logo" className="navbar__logo" />

      <nav aria-label="Main Navigation">
        <ul className="navbar__nav">
          <li className="navbar__item">
            <a href="#">About</a>
          </li>
          <li className="navbar__item">
            <a href="#">Services</a>
          </li>
          <li className="navbar__item">
            <a href="#">Projects</a>
          </li>
          <li className="navbar__item navbar__item--cta">
            <a href="#">Contact</a>
          </li>
        </ul>

        <button className="navbar__hamburger">
          <img src={hamburger} alt="mobile nav icon" />
        </button>
      </nav>
    </header>
  );
}

export default NavBar;
