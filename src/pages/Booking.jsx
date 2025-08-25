import React, { useState } from "react";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickup: "",
    dropoff: "",
    service: ""  
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.phone || !formData.pickup || !formData.dropoff || !formData.service) {
      setError("⚠️ All fields are required!");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("⚠️ Phone number must be 10 digits.");
      return;
    }

    setError("");
    alert(`✅ Booking submitted for a ${formData.service} service!`);
  };

  return (
    <div>
      <h1>Book a Ride</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            type="text"
            name="pickup"
            placeholder="Pickup Location"
            value={formData.pickup}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            type="text"
            name="dropoff"
            placeholder="Dropoff Location"
            value={formData.dropoff}
            onChange={handleChange}
          />
        </div>

       
        <div>
          <label>Select Service: </label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
          >
            <option value="">-- Choose a service --</option>
            <option value="City Ride">City Ride</option>
            <option value="Airport Transfer">Airport Transfer</option>
            <option value="Hourly Rental">Hourly Rental</option>
            <option value="Outstation Trip">Outstation Trip</option>
            <option value="Luxury Ride">Luxury Ride</option>
            <option value="Shared Taxi">Shared Taxi</option>
          </select>
        </div>

        <button type="submit">Book Now</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Booking;