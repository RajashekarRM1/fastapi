import React from "react";
import "./Navbar.css";
import { FiPhone } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import zoloLogo from "../../assets/logo.svg";


const Navbar: React.FC = () => {

  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-left">
      <img
          src={zoloLogo}
          alt="Zolo Logo"
          className="logo"
          onClick={() => navigate("/")}  
          style={{ cursor: "pointer" }}  
        />
      </div>

      <div className="navbar-center">
        <a href="#" className="menu-item blue-bold">ZOLO SCHOLAR</a>
        <a href="#" className="menu-item">LIST YOUR PROPERTY</a>
      </div>

      <div className="navbar-right">
        <span className="contact-item">
          <FiPhone className="icon" /> +91 8247582810
        </span>

        <span className="contact-item">
          <MdOutlineEmail className="icon" /> info@rm1codershub.com
        </span>

        <button className="signin-btn" onClick={() => navigate("/login")}>
          LOGIN IN
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
