import "./TestimonialSection.scss";
import { testimonials } from "../../testimonials";
import TestimonialCard from "../TestimonialCard/TestimonialCard";

function TestimonialSection() {
  return (
    <section className="testimonialSection">
      <h2 className="testimonialSection__title">Client Testimonials</h2>
      <div className="testimonialSection__grid">
        {testimonials.map(t => {
            return <TestimonialCard key={t.id} imgURL={t.imgUrl} comment={t.comment} name={t.name} role={t.role}/>
        })}
      </div>
    </section>
  );
}

export default TestimonialSection;
