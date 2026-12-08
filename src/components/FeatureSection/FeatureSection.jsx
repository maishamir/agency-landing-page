import Button from "../Button/Button";
import {features} from "../../featuresAndServices";
import "./FeatureSection.scss"

function FeatureCard({ desktopImg, imgURL, title, text, variant }) {
  return (
    <article className="featureCard">
      <picture className="featureCard__img-container">
        <source media="(width >= 1024px)" srcSet={desktopImg} />
        <img src={imgURL} alt={title} className="featureCard__image" />
      </picture>

      <div className="featureCard__content">
        <h3 className="featureCard__title">{title}</h3>
        <p className="featureCard__text">{text}</p>
        <Button variant={variant}/>
      </div>
    </article>
  );
}

function FeatureSection() {
  return <section className="featureSection" id="about">
    {features.map(feature => {
        return <FeatureCard key={feature.id} desktopImg={feature.desktopImg} imgURL={feature.imgURL} title={feature.title} text={feature.text} variant={feature.variant} />
    })}
  </section>;
}

export default FeatureSection;
