import logo from "../../assets/images/logo.svg";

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
          <li className="navbar__item">
            <a href="#">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
