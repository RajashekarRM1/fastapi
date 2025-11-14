import React from "react";
import "./Navbar.css";
import { FiPhone } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";

import zoloLogo from "../../assets/logo.svg";


const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img
          src={zoloLogo}   // ← using imported image
          alt="Zolo Logo"
          className="logo"
        />
      </div>

      <div className="navbar-center">
        <a href="#" className="menu-item blue-bold">ZOLO SCHOLAR</a>
        <a href="#" className="menu-item">LIST YOUR PROPERTY</a>
      </div>

      <div className="navbar-right">
        <span className="contact-item">
          <FiPhone className="icon" /> +91 8884518010
        </span>

        <span className="contact-item">
          <MdOutlineEmail className="icon" /> info@zolostays.com
        </span>

        <button className="signin-btn">SIGN IN</button>
      </div>
    </nav>
  );
};

export default Navbar;
