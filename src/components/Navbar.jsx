import React from "react";
import { Link } from "react-router";

function Navbar() {
  return (
    <header style={{ padding: "10px", background: "#f2f2f2" }}>
      <div>
        <img
          id="logo"
          src="https://cdn-icons-png.flaticon.com/512/936/936881.png"
        />
        <h1>BookA Taxi</h1>
      </div>
      <div>
        <nav>
          <Link to="/" style={{ margin: "10px" }}>
            Home
          </Link>
          <Link to="/about" style={{ margin: "10px" }}>
            About Us
          </Link>
          <Link to="/services" style={{ margin: "10px" }}>
            Services
          </Link>
          <Link to="/contact" style={{ margin: "10px" }}>
            Contact
          </Link>
          <Link to="/booking" style={{ margin: "10px" }}>
            Book a Ride
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
