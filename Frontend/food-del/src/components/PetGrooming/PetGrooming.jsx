import React, { useState } from "react";
import axios from "axios";
import './PetGrooming.css';
import groomingImage from '../../assets/grooming_header.jpg';
import petCareImage from '../../assets/pet_care_1.png';
import { useNavigate } from "react-router-dom";

const Grooming = () => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    breed: "",
    contactNumber: "",
    date: "",
    time: "",
    category: "Dog Grooming",
    serviceType: "",
    addOn: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const res = await axios.post("http://localhost:4000/api/grooming", formData);
      setSuccess(res.data.message || "Appointment booked!");
      setFormData({
        name: "",
        address: "",
        breed: "",
        contactNumber: "",
        petType: "Dog",
        date: "",
        time: "",
        category: "Dog Grooming",
        serviceType: "",
        addOn: ""
      });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="consult-vet-container">
      {/* Back Button fixed at top-left */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "relative",
          top: "-95px",
          left: "-470px",
          zIndex: 1000,
          padding: "16px 26px",
          backgroundColor: "#f0f0f0",
          border: "1px solid #ccc",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        ← Back
      </button>

      {/* Header Image */}
      <header className="consult-header">
        <img src={groomingImage} alt="Grooming Service" />
      </header>

      <div className="content">
        <h1>Book a Pet Grooming Appointment</h1>

        {/* Middle Image */}
        <div className="vet-middle-image">
          <img src={petCareImage} alt="Pet Care" />
        </div>

        <form className="vet-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="breed"
            placeholder="Pet Breed"
            value={formData.breed}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="contactNumber"
            placeholder="Contact Number"
            value={formData.contactNumber}
            onChange={handleChange}
            required
          />
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="Dog Grooming">Dog Grooming</option>
            <option value="Cat Grooming">Cat Grooming</option>
          </select>
          <label>
            Date:
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Time:
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </label>
          <input
            type="text"
            name="serviceType"
            placeholder="Service Type (e.g. Bath, Trim, Nail Cut)"
            value={formData.serviceType}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="addOn"
            placeholder="Add-on (e.g. Teeth Cleaning, Ear Care)"
            value={formData.addOn}
            onChange={handleChange}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Booking..." : "Book Appointment"}
          </button>
          {success && <p className="success-msg">{success}</p>}
          {error && <p className="error-msg">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default Grooming;
