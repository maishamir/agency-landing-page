import Logo from "../../assets/images/logo.svg?react";
import "./NavBar.scss";
import hamburger from "../../assets/images/icon-hamburger.svg";
import { useState } from "react";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <Logo className="navbar__logo" fill="white" />

      <nav aria-label="Main Navigation">
        <ul className={`navbar__nav ${isMenuOpen ? "navbar__nav--open" : ""}`}>
          <li className="navbar__item" onClick={() => setIsMenuOpen(false)}>
            <a href="#about">About</a>
          </li>
          <li className="navbar__item" onClick={() => setIsMenuOpen(false)}>
            <a href="#services">Services</a>
          </li>
          <li className="navbar__item" onClick={() => setIsMenuOpen(false)}>
            <a href="#projects">Projects</a>
          </li>
          <li className="navbar__item navbar__item--cta" onClick={() => setIsMenuOpen(false)}>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <button className="navbar__hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <img src={hamburger} alt="mobile nav icon" />
        </button>
      </nav>
    </header>
  );
}

export default NavBar;
