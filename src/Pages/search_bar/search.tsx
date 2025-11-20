import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { FaCalendarAlt } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./search.css";

export default function ZoloFilter() {
  const [selectedType, setSelectedType] = useState("coliving");

  const [showGender, setShowGender] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showAmenities, setShowAmenities] = useState(false);

  const [joinDate, setJoinDate] = useState<Date | null>(null);
  const [gender, setGender] = useState("");

  // ⭐ CITY DROPDOWN
  const [selectedCity, setSelectedCity] = useState("Hyderabad");
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  const cities = [
    "Bangalore",
    "Chennai",
    "Coimbatore",
    "Delhi",
    "Gurugram",
    "Hyderabad",
    "Mumbai",
    "Noida",
    "Pune",
  ];

  const hotLocations = [
    "Gachibowli",
    "Gopanpally Gachibowli",
    "Gowdiloddy",
    "HITEC City",
    "Journalist colony",
    "KOKAPET",
    "Kondapur",
    "KPHB",
    "Kukatpally",
    "Lanco Hills Manikonda",
  ];

  const toggleGender = () => {
    setShowGender(!showGender);
    setShowCalendar(false);
    setShowAmenities(false);
    setShowCityDropdown(false);
  };

  const toggleCalendar = () => {
    setShowCalendar(!showCalendar);
    setShowGender(false);
    setShowAmenities(false);
    setShowCityDropdown(false);
  };

  const toggleAmenities = () => {
    setShowAmenities(!showAmenities);
    setShowGender(false);
    setShowCalendar(false);
    setShowCityDropdown(false);
  };

  return (
    <>
      {/* DARK OVERLAY */}
      <div
        className="filter-overlay"
        onClick={() => {
          setShowGender(false);
          setShowCalendar(false);
          setShowAmenities(false);
          setShowCityDropdown(false);
        }}
      ></div>

      {/* LEFT DRAWER */}
      <div className="filter-drawer">
        <div className="filter-close" onClick={() => window.history.back()}>
          ✕
        </div>

        <div className="filter-wrapper">
          {/* TITLE + CITY DROPDOWN */}
          <h2
            className="filter-title"
            onClick={(e) => {
              e.stopPropagation();
              setShowCityDropdown(!showCityDropdown);
            }}
          >
            Find Your Zolo, Your Way In{" "}
            <span className="city-select">{selectedCity} ▼</span>
          </h2>

          {/* CITY DROPDOWN */}
          {showCityDropdown && (
            <div
              className="city-dropdown"
              onClick={(e) => e.stopPropagation()}
            >
              {cities.map((city, index) => (
                <div
                  key={index}
                  className="city-dropdown-item"
                  onClick={() => {
                    setSelectedCity(city);
                    setShowCityDropdown(false);
                  }}
                >
                  {city}
                </div>
              ))}
            </div>
          )}

          {/* FILTER TABS */}
          <div className="filter-tabs">
            {/* Coliving */}
            <div
              className={`filter-option ${
                selectedType === "coliving" ? "active" : ""
              }`}
              onClick={() => setSelectedType("coliving")}
            >
              <span className="tick">✔</span> Coliving
              <span className="new-tag">NEW</span>
            </div>

            {/* Student */}
            <div
              className={`filter-option ${
                selectedType === "student" ? "active" : ""
              }`}
              onClick={() => setSelectedType("student")}
            >
              <input type="radio" /> Student Only
            </div>

            {/* Gender */}
            <div className="filter-box" onClick={toggleGender}>
              {gender || "Gender"}
              {showGender ? <FiChevronUp /> : <FiChevronDown />}
            </div>

            {showGender && (
              <div className="dropdown-box gender-dropdown">
                <div
                  className="dropdown-item"
                  onClick={() => {
                    setGender("Men");
                    setShowGender(false);
                  }}
                >
                  Men
                </div>
                <div
                  className="dropdown-item"
                  onClick={() => {
                    setGender("Women");
                    setShowGender(false);
                  }}
                >
                  Women
                </div>
                <div
                  className="dropdown-item"
                  onClick={() => {
                    setGender("Unisex");
                    setShowGender(false);
                  }}
                >
                  Unisex
                </div>
              </div>
            )}

            {/* Joining Date */}
            <div className="filter-box join-box" onClick={toggleCalendar}>
              {joinDate ? joinDate.toDateString() : "Joining Date"}{" "}
              <FaCalendarAlt />
            </div>

            {showCalendar && (
              <div className="calendar-popup calendar-dropdown">
                <DatePicker
                  selected={joinDate}
                  onChange={(date) => {
                    setJoinDate(date);
                    setShowCalendar(false);
                  }}
                  inline
                />
              </div>
            )}

            {/* Amenities */}
            <div className="filter-box amenity-box" onClick={toggleAmenities}>
              Amenities {showAmenities ? <FiChevronUp /> : <FiChevronDown />}
            </div>

            {showAmenities && (
              <div className="dropdown-box amenities amenities-dropdown">
                <div className="dropdown-item">AC</div>
                <div className="dropdown-item">Food</div>
                <div className="dropdown-item">Fridge</div>
                <div className="dropdown-item">Gym</div>
                <div className="dropdown-item">Parking</div>
                <div className="dropdown-item">Power Backup</div>
              </div>
            )}
          </div>

          {/* Inputs */}
          <h3 className="filter-label">Where would you like to stay?</h3>
          <input
            className="filter-input"
            placeholder="Search for the Place, Locality or Landmark"
          />

          <div className="location-tags">
            {hotLocations.map((loc, i) => (
              <span key={i} className="location-tag">
                {loc}
              </span>
            ))}
            <span className="view-more">View More</span>
          </div>

          <h3 className="filter-label">Looking for a specific property?</h3>
          <input className="filter-input" placeholder="Search for Properties" />

          <h3 className="filter-label">
            Please share details below for us to help you better.
          </h3>
          <input className="filter-input" placeholder="Name" />
          <input className="filter-input" placeholder="Contact Number" />
          <input className="filter-input" placeholder="Email ID" />

          <button className="filter-search-btn">Search</button>
        </div>
      </div>
    </>
  );
}
