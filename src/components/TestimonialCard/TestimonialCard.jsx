import "./TestimonialCard.scss";
import img from "../../assets/images/image-emily.jpg";

function TestimonialCard() {
  return (
    <article className="testimonialCard">
      <div className="testimonialCard__body">
        <img
          src={img}
          alt={`image of Emily R.`}
          className="testimonialCard__image"
        />
        <p className="testimonialCard__text">
          We put our trust in Sunnyside and they delivered, making sure our
          needs were met and deadlines were always hit.
        </p>
      </div>

      <div className="testimonialCard__author">
        <p className="testimonialCard__name">Emily R.</p>
        <p className="testimonialCard__role">Marketing Director</p>
      </div>
    </article>
  );
}

export default TestimonialCard;
