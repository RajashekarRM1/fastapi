import "./Herosection.css";
import sofaImage from "../../assets/hero-img.jpg";

import img1 from "../../assets/hero_images/image1.jpg";
import img2 from "../../assets/hero_images/image2.jpg";
import img3 from "../../assets/hero_images/image3.jpg";
import img4 from "../../assets/hero_images/image4.jpg";
import img5 from "../../assets/hero_images/image5.jpg";
import img6 from "../../assets/hero_images/image6.jpg";
import img7 from "../../assets/hero_images/image7.jpg";
import img8 from "../../assets/hero_images/image10.jpg";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const navigate = useNavigate();

  const cities = [
    { name: "Bangalore", image: img1 },
    { name: "Chennai", image: img2 },
    { name: "Coimbatore", image: img3 },
    { name: "Pune", image: img4, active: true },
    { name: "Hyderabad", image: img5 },
    { name: "Noida", image: img6 },
    { name: "Mumbai", image: img7 },
    { name: "Gurugram", image: img8 },
  ];

  return (
    <>
      <div className="hero-section">
        <div className="left-box">
          <h1 className="title">
            Your Stay <span>Your Way.</span>
          </h1>

          <div className="tag-box">
            <span>🍽</span> Make your own food or take a subscription
          </div>

           <div className="search-bar">
            <input
              placeholder="Find a Zolo near your place of Work/Study"
              onClick={() => navigate("/search")}  
            />
            <span className="search-icon">🔍</span>
            <button className="near-me-btn">📍 Near Me</button>
          </div>
        </div>

        <div className="right-box">
          <img src={sofaImage} alt="Sofa" className="hero-img" />
        </div>
      </div>

      <div className="city-section">
        <div className="city-row">
          {cities.map((city, idx) => (
            <div className="city-card" key={idx}>
              <div className={`city-icon-box ${city.active ? "active" : ""}`}>
                <img src={city.image} className="city-img default" alt={city.name} />
                <img src={city.image} className="city-img hover" alt={city.name} />
              </div>
              <p className={city.active ? "active" : ""}>{city.name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomePage;
