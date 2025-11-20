import "./Memory.css";

const MemoriesSection = () => {
  return (
    <section className="memory-wrapper">
      <div className="memory-box">

        <div className="memory-left">
          <img src="/memories.jpg" alt="Memories" />
        </div>

        <div className="memory-right">
          <h1>
            Let’s make some <br />
            <span>Memories!</span>
          </h1>

          <button className="zo-club-btn">Zo-Club</button>
        </div>

      </div>
    </section>
  );
};

export default MemoriesSection;
