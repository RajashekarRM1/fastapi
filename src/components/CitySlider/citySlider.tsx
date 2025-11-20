
import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./CitySlider.css";

const cities = [
  { name: "AmbeGoan", img: "/assets/image1.jpg" },
  { name: "Balewadi", img: "/assets/image2.jpg" },
  { name: "Baner", img: "/assets/image3.jpg" },
  { name: "Dhankawadi", img: "/assets/image4.jpg" },
  { name: "Hadapsar", img: "/assets/image5.jpg" },
  { name: "Hinjewadi Phase 1", img: "/assets/image6.jpg" },
  { name: "Hinjewadi Phase 2", img: "/assets/image7.jpg" },
  { name: "Katraj", img: "/assets/image8.jpg" },
  { name: "Koregaon Park", img: "/assets/image9.jpg" },
];

export default function CitySlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cardWidth = slider.querySelector(".city-card")?.clientWidth || 260;
    const gap = 20;

    slider.scrollBy({
      left: dir === "left" ? -(cardWidth * 4 + gap * 4) : (cardWidth * 4 + gap * 4),
      behavior: "smooth",
    });
  };

  return (
    <div className="city-slider-wrapper">

      <h1 className="slider-title">
        Find your Zolo, <span>your way</span>
      </h1>

      <button className="arrow left" onClick={() => scroll("left")}>
        <FiChevronLeft />
      </button>

      <button className="arrow right" onClick={() => scroll("right")}>
        <FiChevronRight />
      </button>

      <div className="fade-left"></div>
      <div className="fade-right"></div>

      <div className="city-slider" ref={sliderRef}>
        {cities.map((item, index) => (
          <div className="city-card" key={index}>
            <div className="city-img-box">
              <img src={item.img} alt={item.name} />
            </div>
            <p className="city-name">{item.name}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
