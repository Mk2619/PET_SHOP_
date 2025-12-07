import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './DogBoarding.css';

// Carousel images
import header1 from '../../assets/dog_boarding_header1.jpg';
import header2 from '../../assets/dog_boarding_header2.jpg';
import header3 from '../../assets/dog_boarding_header3.jpg';

const DogBoarding = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    petName: '',
    petType: 'Dog',
    address: '',
    mobile: '',
    email: '',
    breedCategory: 'Small Breed',
    dateFrom: '',
    dateTo: '',
    age: '',
    vaccinated: 'Yes',
    room: 'AC',
    boardingMode: 'Pickup',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [dateError, setDateError] = useState('');

  // Carousel state
  const images = [header1, header2, header3];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 3000); // change every 3s
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === 'dateFrom' || e.target.name === 'dateTo') setDateError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    if (formData.dateFrom && formData.dateTo && new Date(formData.dateTo) < new Date(formData.dateFrom)) {
      setDateError('"To" date cannot be before "From" date');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:4000/api/dogboarding', formData);
      setSuccess(res.data.message);
      setFormData({
        name: '',
        petName: '',
        petType: 'Dog',
        address: '',
        mobile: '',
        email: '',
        breedCategory: 'Small Breed',
        dateFrom: '',
        dateTo: '',
        age: '',
        vaccinated: 'Yes',
        room: 'AC',
        boardingMode: 'Pickup',
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div className="dogboarding-container">
      <button className="back-button" onClick={() => navigate(-1)}>← Back</button>

      {/* Carousel Header */}
      <header className="boarding-header">
        <div className="simple-carousel">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Boarding ${index + 1}`}
              className={index === currentIndex ? 'active' : ''}
            />
          ))}
          {/* <div className="carousel-overlay">
            <h2>Safe & Comfortable Boarding</h2>
          </div> */}
        </div>
      </header>

      {/* Content Section */}
      <div className="boarding-content">
        <h1>Book Pet Boarding</h1>
        { <p>Safe and comfortable boarding services for your pets.</p> }

        {/* Booking Form */}
        <form className="boarding-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
          <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
          <input type="tel" name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} required pattern="[0-9]{10}" title="Enter 10-digit mobile number" />
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <input type="text" name="petName" placeholder="Pet Name" value={formData.petName} onChange={handleChange} required />
          <select name="petType" value={formData.petType} onChange={handleChange} required>
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Cat & Dog">Cat & Dog</option>
          </select>
          <select name="breedCategory" value={formData.breedCategory} onChange={handleChange} required>
            <option value="Small Breed">Small Breed</option>
            <option value="Medium Breed">Medium Breed</option>
            <option value="Large Breed">Large Breed</option>
            <option value="Giant">Giant</option>
          </select>
          <select name="room" value={formData.room} onChange={handleChange} required>
            <option value="AC">AC</option>
            <option value="NON-AC">NON-AC</option>
          </select>
          <select name="boardingMode" value={formData.boardingMode} onChange={handleChange} required>
            <option value="Pickup">Pickup</option>
            <option value="Drop">Drop</option>
            <option value="Pickup and Drop">Pickup and Drop</option>
            <option value="None">None</option>
          </select>

          <div className="date-inputs">
            <div className="date-field">
              <label>From:</label>
              <input type="date" name="dateFrom" value={formData.dateFrom} onChange={handleChange} required />
            </div>
            <div className="date-field">
              <label>To:</label>
              <input type="date" name="dateTo" value={formData.dateTo} onChange={handleChange} required />
            </div>
          </div>
          {dateError && <p className="error-msg">{dateError}</p>}

          <input type="number" name="age" placeholder="Age of Pet (years)" value={formData.age} onChange={handleChange} min="0" required />

          <div className="vaccinated-field">
            <label>Vaccinated:</label>
            <label>
              <input type="radio" name="vaccinated" value="Yes" checked={formData.vaccinated === 'Yes'} onChange={handleChange} /> Yes
            </label>
            <label>
              <input type="radio" name="vaccinated" value="No" checked={formData.vaccinated === 'No'} onChange={handleChange} /> No
            </label>
          </div>

          <button type="submit" disabled={loading}>{loading ? 'Booking...' : 'Book Appointment'}</button>
          {success && <p className="success-msg">{success}</p>}
          {error && <p className="error-msg">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default DogBoarding;
