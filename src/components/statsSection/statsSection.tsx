
import './statsSection.css';

const StatsSection = () => {
  return (
    <div className="stats-wrapper">
        <h2 className="stats-title">
            We are India's Most Celebrated <span>Coliving</span>Spaces
        </h2>
        <div className="stats-row">
            <div className="stat-box">
                <h2>50k+</h2>
                <p>Delighted Customers</p>
            </div>

            <div className="stat-box">
                <h2>450+</h2>
                <p>Zolo Habitats</p>
            </div>
            <div className="stat-box">
                <h2>10+</h2>
                <p>Cities & Counting</p>
            </div>
        </div>

    </div>
  );
};

export default StatsSection;