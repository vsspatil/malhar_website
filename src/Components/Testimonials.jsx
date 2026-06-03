import { useEffect, useState } from "react";
import "../Styles/testimonilas.css";

const testimonials = [
  {
    name: "Shivam Singh",
    text:
      "Very supportive environment, good setup right place to grow your knowledge.",
    img: "/images/person2.png"
  },
  {
    name: "Sonu Yadav",
    text:
      "That's the good opportunity to improve your knowledge 🖥️",
    img: "/images/person5.png"
  },
  
  {
    name: "Sai batkulwar",
    text:
      "Malhar Infotech provides quality training with practical learning in a supportive environment...💯👌",
    img: "/images/person1.png"
  }
  ,
  
  {
    name: "Avneesh Yadav",
    text:
      "That's the good one institute.",
    img: "/images/person3.png"
  }
  ,
  
  {
    name: "Danny Devhare",
    text:
      "Good 📍",
    img: "/images/person4.png"
  }
];

const Testimonials = () => {
  const [active, setActive] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonials-section">
      <p className="small-title">TESTIMONIALS</p>
      <h2 className="main-title">What Our Client Say</h2>

      <div className="testimonial-container">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className={`testimonial-card ${
              index === active ? "active" : ""
            }`}
          >
            <div className="avatar-wrapper">
              <img src={item.img} alt={item.name} />
            </div>

            <h4>{item.name}</h4>
            <p className="testimonial-text">“{item.text}”</p>

            <div className="stars">★★★★★</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
