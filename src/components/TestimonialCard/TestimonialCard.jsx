import "./TestimonialCard.scss";

function TestimonialCard({ imgURL, name, comment, role }) {
  return (
    <article className="testimonialCard">
      <div className="testimonialCard__body">
        <img
          src={imgURL}
          alt={`image of ${name}`}
          className="testimonialCard__image"
        />
        <p className="testimonialCard__comment">{comment}</p>
      </div>

      <div className="testimonialCard__author">
        <p className="testimonialCard__name">{name}</p>
        <p className="testimonialCard__role">{role}</p>
      </div>
    </article>
  );
}

export default TestimonialCard;
