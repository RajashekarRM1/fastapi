import "./TestimonialSection.css";

export default function TestimonialSection() {
  return (
    <div className="testimonial-wrapper">

      <h2 className="testimonial-title">
        Let’s hear it from <span>Zoloites</span>
      </h2>

      {/* LEFT */}
      <div className="card-block left">
        <h2 className="card-name orange">KARTHIK GOEL</h2>
        <div className="card-box">
          Eat, Sleep, Co-game, Co-live, Repeat!
          <p className="sub">• Gaming Guru</p>
        </div>
        <div className="card-bg bg-orange"></div>
      </div>

      {/* RIGHT */}
      <div className="card-block right">
        <h2 className="card-name pink">ESTER MATHEW</h2>
        <div className="card-box">
          Zolo is my….. “Always”.
          <p className="sub">• Perky Potter Head</p>
        </div>
        <div className="card-bg bg-pink"></div>
      </div>

      {/* LEFT */}
      <div className="card-block left">
        <h2 className="card-name teal">RISHIKA GUPTA</h2>
        <div className="card-box">
          Breath in Coliving, exhale worries.
          <p className="sub">• Yoga Yuppie</p>
        </div>
        <div className="card-bg bg-teal"></div>
      </div>

      {/* RIGHT */}
      <div className="card-block right">
        <h2 className="card-name blue">RAHUL PANDEY</h2>
        <div className="card-box">
          All I need is some Coffee and Colive.
          <p className="sub">• Coffee Connoisseur</p>
        </div>
        <div className="card-bg bg-blue"></div>
      </div>

      {/* LEFT (ARMAN ALI) */}
      <div className="card-block left">
        <h2 className="card-name purple">ARMAN ALI</h2>
        <div className="card-box">
          Good music, friends & vibes.
          <p className="sub">• Music Maven</p>
        </div>
        <div className="card-bg bg-purple"></div>
      </div>

    </div>
  );
}
