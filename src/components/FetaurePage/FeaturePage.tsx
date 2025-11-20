import React from "react";
import "./FeaturePage.css";

const FeaturesPage: React.FC = () => {
  return (
  <div className="features-wrapper">

  {/* SECTION 1 — IMAGE RIGHT, TEXT LEFT */}
  <div className="feature-section reverse">
    <div className="feature-image-block peach-bg">
      <h1 className="feature-large-title">
        FIND <span>EASY</span>
      </h1>
      <img src="https://visor.gumlet.io//public/assets/images/findEasy.png" alt="Find Easy"/>
    </div>

    <div className="feature-text-block">
      <h2>Easy on the pocket, <span>Easy on the mind.</span></h2>
      <div className="feature-list">
        <div><p>Fully Furnished Homes</p><p>WhatsApp Video Tour</p></div>
        <div><p>Loaded Amenities</p><p>Zero Brokerage</p></div>
        <div><p>App Based Search</p><p>One Month Deposit</p></div>
      </div>
    </div>
  </div>

  {/* SECTION 2 — IMAGE LEFT, TEXT RIGHT */}
  <div className="feature-section">
    <div className="feature-image-block pink-bg">
      <h1 className="feature-large-title">
        STAY <span>EASY</span>
      </h1>
      <img src="https://visor.gumlet.io//public/assets/images/stay-easy.png" alt="Stay Easy"/>
    </div>

    <div className="feature-text-block">
      <h2>Perfect for working, <span>More so for unwinding after.</span></h2>
      <div className="feature-list">
        <div><p>24x7 Assistance</p><p>WhatsApp Video Tour</p></div>
        <div><p>App Based Issue Resolution</p><p>Zero Brokerage</p></div>
        <div><p>Thoughtful Facilities</p><p>One Month Deposit</p></div>
      </div>
    </div>
  </div>

  {/* SECTION 3 — IMAGE RIGHT, TEXT LEFT */}
  <div className="feature-section reverse">
    <div className="feature-image-block blue-bg">
      <h1 className="feature-large-title">
        BOND <span>EASY</span>
      </h1>
      <img src="https://visor.gumlet.io//public/assets/images/bond-easy.png" alt="Bond Easy"/>
    </div>

    <div className="feature-text-block">
      <h2>Join & vibe <span>with a vibrant colourful community.</span></h2>
      <div className="feature-list">
        <div><p>Choose Your Coliving Mates</p><p>Network & Collaborate</p></div>
        <div><p>Social Calendar</p><p>Get Mentored</p></div>
        <div><p>Events, Celebrations</p><p>& Pop Ups</p></div>
      </div>
    </div>
  </div>

</div>

  );
};

export default FeaturesPage;
