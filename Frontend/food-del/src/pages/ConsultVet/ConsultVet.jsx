import React, { useState } from "react";
import axios from "axios";
import './ConsultVet.css';
import vetImage from '../../assets/vet_consultation.png'; // header image
import petCareImage from '../../assets/pet_care.png'; // middle image
import { useNavigate } from "react-router-dom";

const ConsultVet = () => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    breed: "",
    healthIssue: "",
    contactNumber: "",
    preferredDay: "Friday"
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const res = await axios.post("http://localhost:4000/api/vetconsult", formData);
      setSuccess(res.data.message);
      setFormData({
        name: "",
        address: "",
        breed: "",
        healthIssue: "",
        contactNumber: "",
        preferredDay: "Friday"
      });
    } catch (err) {
      console.error("❌ Error booking consultation:", err);
      setError(err.response?.data?.message || "Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="consult-vet-container" style={{ position: "relative" }}>
      {/* Fixed Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "relative",
          top: "20px",
          left: "-509px",
          zIndex: 9999,
          padding: "8px 12px",
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold",
          boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
        }}
      >
        ← Back
      </button>

      {/* Header Image */}
      <header className="consult-header">
        <img src={vetImage} alt="Vet Consultation" />
      </header>

      {/* Content */}
      <div className="content">
        <h1>Book a Vet Consultation</h1>
        <p>Available on Friday & Saturday (Evening)</p>

        {/* Middle Image */}
        <div className="vet-middle-image">
          <img src={petCareImage} alt="Pet Care" />
        </div>

        {/* Form */}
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
            type="text"
            name="healthIssue"
            placeholder="Health Issue"
            value={formData.healthIssue}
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
            name="preferredDay"
            value={formData.preferredDay}
            onChange={handleChange}
            required
          >
            <option value="Friday">Friday</option>
            <option value="Saturday">Saturday</option>
          </select>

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

export default ConsultVet;
