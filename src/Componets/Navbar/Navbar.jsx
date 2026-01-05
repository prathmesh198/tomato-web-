import React, { useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";

export const Navbar = ({ setShowlogin, showlogin }) => {
  const [menu, setMenu] = useState("home");

  return (
    <div className="Navbar">
      {/* Logo */}
      <Link to="/">
        <img src={assets.logo} alt="logo" className="logo" />
      </Link>

      {/* Menu Items */}
      <ul className="navbarMenu">
        <Link to="/">
          <li
            onClick={() => setMenu("home")}
            className={menu === "home" ? "active" : ""}
          >
            Home
          </li>
        </Link>

        <li
          onClick={() => setMenu("menu")}
          className={menu === "menu" ? "active" : ""}
        >
          Menu
        </li>

        <li
          onClick={() => setMenu("mobile_app")}
          className={menu === "mobile_app" ? "active" : ""}
        >
          Mobile App
        </li>

        <li
          onClick={() => setMenu("contact_us")}
          className={menu === "contact_us" ? "active" : ""}
        >
          Contact Us
        </li>
      </ul>

      {/* Right Section */}
      <div className="right">
        <button
          className="loginBtn"
          onClick={() => setShowlogin(!showlogin)}
        >
          {showlogin ? "Close" : "Login"}
        </button>
      </div>
    </div>
  );
};
