import { services } from "../../featuresAndServices";
import "./ServiceSection.scss";

function ServiceCard({ desktopImg, imgURL, title, text, color }) {
  return (
    <article className="serviceCard">
      <picture>
        <source media="(width >= 768px)" srcSet={desktopImg} />
        <img src={imgURL} alt={title} className="serviceCard__image" />
      </picture>

      <div className="serviceCard__content">
        <h3 className={`serviceCard__title serviceCard__title--${color}`}>{title}</h3>
        <p className={`serviceCard__text serviceCard__text--${color}`}>{text}</p>
      </div>
    </article>
  );
}

function ServiceSection() {
  return (
    <section className="serviceSection" id="services">
      {services.map((service) => {
        return (
          <ServiceCard
            key={service.id}
            desktopImg={service.desktopImg}
            imgURL={service.imgURL}
            title={service.title}
            text={service.text}
            color={service.color}
          />
        );
      })}
    </section>
  );
}

export default ServiceSection;
