import React, { useEffect, useState } from "react";
import axios from "axios";
import './PetGrooming.css';

const PetGrooming = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/grooming");
        setBookings(res.data);
      } catch (err) {
        setError("Failed to fetch grooming bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="admin-vet-container">
      <h1>Pet Grooming Appointments</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="error-msg">{error}</p>}

      {!loading && !error && bookings.length === 0 && (
        <p>No grooming bookings yet.</p>
      )}

      {!loading && bookings.length > 0 && (
        <table className="consult-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Address</th>
              <th>Breed</th>
              <th>Contact Number</th>
              {/* <th>Pet Type</th> */}
              <th>Grooming Category</th>
              <th>Service Type</th>
              <th>Add-On</th>
              <th>Date</th>
              <th>Time</th>
              <th>Booked At</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td data-label="Name">{b.name}</td>
                <td data-label="Address">{b.address}</td>
                <td data-label="Breed">{b.breed}</td>
                <td data-label="Contact Number">{b.contactNumber}</td>
                {/* <td data-label="Pet Type">{b.petType}</td> */}
                <td data-label="Grooming Category">{b.category}</td>
                <td data-label="Service Type">{b.serviceType}</td>
                <td data-label="Add-On">{b.addOn}</td>
                <td data-label="Date">{b.date}</td>
                <td data-label="Time">{b.time}</td>
                <td data-label="Booked At">{new Date(b.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PetGrooming;
