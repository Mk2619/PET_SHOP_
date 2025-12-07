import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Header.css';

// Import your images
import banner1 from './images/banner1.svg';
import banner2 from './images/banner2.svg';
import banner3 from './images/banner3.svg';

const Header = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const trackRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation(); // to check current path

  const images = [banner1, banner2, banner3];
  const slides = [images[images.length - 1], ...images, images[0]];

  const handleVisitClick = () =>
    window.open("https://maps.app.goo.gl/YwpbSGD1hcFvDa7r9", "_blank");

  const handleNavigate = (path) => {
    navigate(path);
    setDashboardOpen(false);
  };

  const handleResize = () => {
    setIsMobile(window.innerWidth <= 900);
    if (window.innerWidth > 900) setDashboardOpen(false);
  };

  const slideTo = (index) => {
    setCurrentSlide(index);
  };

  const handleBack = () => {
    navigate('/');
  };

  // Auto slide with functional update
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Handle infinite loop transitions
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    track.style.transition = 'transform 0.8s ease-in-out';
    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    const handleTransitionEnd = () => {
      if (currentSlide >= slides.length - 1) {
        track.style.transition = 'none';
        setCurrentSlide(1);
        track.style.transform = `translateX(-100%)`;
      } else if (currentSlide <= 0) {
        track.style.transition = 'none';
        setCurrentSlide(slides.length - 2);
        track.style.transform = `translateX(-${(slides.length - 2) * 100}%)`;
      }
    };

    track.addEventListener('transitionend', handleTransitionEnd);
    return () => track.removeEventListener('transitionend', handleTransitionEnd);
  }, [currentSlide, slides.length]);

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="header">
      {/* Back Button for all pages except home */}
      {location.pathname !== '/' && (
        <button className="back-button" onClick={handleBack}>
          &#8592; Back
        </button>
      )}

      {/* Desktop Buttons */}
      {!isMobile && (
        <div className="button-row">
          <button onClick={handleVisitClick}>Visit us</button>
          <button onClick={() => handleNavigate('/consult-vet')}>Consult a Vet</button>
          <button onClick={() => handleNavigate('/pharmacy')}>Pharmacy</button>
          <button onClick={() => handleNavigate('/dog-boarding')}>Dog Boarding</button>
          <button onClick={() => handleNavigate('/pet-accessories')}>Pet Accessories</button>
          <button onClick={() => handleNavigate('/pet-grooming')}>Pet Grooming</button>
        </div>
      )}

      {/* Carousel */}
      <div className="carousel">
        <div className="carousel-track" ref={trackRef}>
          {slides.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`banner-${idx}`}
              loading="lazy"
              className="carousel-image"
            />
          ))}
        </div>

        <button className="arrow left" onClick={() => slideTo(currentSlide - 1)}>
          &#10094;
        </button>
        <button className="arrow right" onClick={() => slideTo(currentSlide + 1)}>
          &#10095;
        </button>

        <div className="dots">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={idx === (currentSlide - 1 + images.length) % images.length ? 'dot active' : 'dot'}
              onClick={() => slideTo(idx + 1)}
            ></span>
          ))}
        </div>
      </div>

      {/* Mobile Hamburger */}
      {isMobile && (
        <>
          <div className={`hamburger ${dashboardOpen ? 'open' : ''}`} onClick={() => setDashboardOpen(!dashboardOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className={`overlay ${dashboardOpen ? 'open' : ''}`} onClick={() => setDashboardOpen(false)}>
            <div className="dashboard" onClick={(e) => e.stopPropagation()}>
              <button onClick={handleVisitClick}>Visit us</button>
              <button onClick={() => handleNavigate('/consult-vet')}>Consult a Vet</button>
              <button onClick={() => handleNavigate('/pharmacy')}>Pharmacy</button>
              <button onClick={() => handleNavigate('/dog-boarding')}>Dog Boarding</button>
              <button onClick={() => handleNavigate('/pet-accessories')}>Pet Accessories</button>
              <button onClick={() => handleNavigate('/pet-grooming')}>Pet Grooming</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Header;
