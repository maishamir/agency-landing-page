import Arrow from "../../assets/images/icon-arrow-down.svg?react";
import "./Hero.scss";
function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__text">We are creatives</h1>
        <a href="#about">
          <Arrow className="hero__arrow bounce" />
        </a>
      </div>
    </section>
  );
}

export default Hero;
