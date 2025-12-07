import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminDogBoarding.css';

const AdminDogBoarding = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filter state
  const [filterPetType, setFilterPetType] = useState('');
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filterPetType, filterDateFrom, filterDateTo, bookings]);

  const fetchBookings = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/dogboarding');
      setBookings(res.data.data || []);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch bookings');
    }
    setLoading(false);
  };

  const applyFilters = () => {
    let filtered = [...bookings];

    if (filterPetType) {
      filtered = filtered.filter((b) => b.petType === filterPetType);
    }

    if (filterDateFrom) {
      filtered = filtered.filter((b) => new Date(b.dateFrom) >= new Date(filterDateFrom));
    }

    if (filterDateTo) {
      filtered = filtered.filter((b) => new Date(b.dateTo) <= new Date(filterDateTo));
    }

    setFilteredBookings(filtered);
  };

  return (
    <div className="admin-dogboarding-container">
      <h1>Dog Boarding Bookings</h1>

      {/* Filters */}
      <div className="filters">
        <select value={filterPetType} onChange={(e) => setFilterPetType(e.target.value)}>
          <option value="">All Pet Types</option>
          <option value="Dog">Dog</option>
          <option value="Cat">Cat</option>
          <option value="Cat & Dog">Cat & Dog</option>
        </select>

        <label>
          From:
          <input type="date" value={filterDateFrom} onChange={(e) => setFilterDateFrom(e.target.value)} />
        </label>

        <label>
          To:
          <input type="date" value={filterDateTo} onChange={(e) => setFilterDateTo(e.target.value)} />
        </label>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="error-msg">{error}</p>
      ) : filteredBookings.length === 0 ? (
        <p className="no-data">No bookings found.</p>
      ) : (
        <div className="table-responsive">
          <table className="admin-dogboarding-table">
            <thead>
              <tr>
                <th>Owner Name</th>
                <th>Pet Name</th>
                <th>Pet Type</th>
                <th>Breed Category</th>
                <th>Room</th>
                <th>Boarding Mode</th>
                <th>Age</th>
                <th>Vaccinated</th>
                <th>Date From</th>
                <th>Date To</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Booking Created</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking._id}>
                  <td data-label="Owner Name">{booking.name}</td>
                  <td data-label="Pet Name">{booking.petName}</td>
                  <td data-label="Pet Type">{booking.petType}</td>
                  <td data-label="Breed Category">{booking.breedCategory}</td>
                  <td data-label="Room">{booking.room}</td>
                  <td data-label="Boarding Mode">{booking.boardingMode}</td>
                  <td data-label="Age">{booking.age}</td>
                  <td data-label="Vaccinated">{booking.vaccinated}</td>
                  <td data-label="Date From">{new Date(booking.dateFrom).toLocaleDateString()}</td>
                  <td data-label="Date To">{new Date(booking.dateTo).toLocaleDateString()}</td>
                  <td data-label="Mobile">{booking.mobile}</td>
                  <td data-label="Email">{booking.email}</td>
                  <td data-label="Booking Created">{new Date(booking.createdAt).toLocaleString()}</td>
                  <td data-label="Action">
                    {/* Delete button optional */}
                    {/* <button className="delete-btn" onClick={() => deleteBooking(booking._id)}>Delete</button> */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDogBoarding;
