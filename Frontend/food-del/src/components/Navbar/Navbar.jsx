import React, { useContext, useState, useEffect } from "react";
import { assets, food_list } from "../../assets/assets";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { StoreContext } from "../../Context/StoreContext";
import "./Navbar.css";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const { getTotalCartAmount, token } = useContext(StoreContext);
  const [searchActive, setSearchActive] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 750);
  const navigate = useNavigate();
  const location = useLocation();

  const handleResize = () => setIsMobile(window.innerWidth <= 750);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  const filteredResults = food_list.filter(
    (item) =>
      item.food_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.food_desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const scrollToHash = (hash, menuName) => {
    setMenu(menuName);
    if (location.pathname !== "/") {
      navigate(`/${hash}`);
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.querySelector(hash);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
    setDashboardOpen(false);
  };

  const handleVisitClick = () => navigate("/visit");

  useEffect(() => {
    const handleScroll = () => {
      const exploreMenu = document.querySelector("#explore-menu");
      const footer = document.querySelector("#footer");
      const scrollY = window.scrollY + 100;

      if (footer && scrollY >= footer.offsetTop) setMenu("contact");
      else if (exploreMenu && scrollY >= exploreMenu.offsetTop) setMenu("menu");
      else setMenu("home");
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="navbar">
      {/* Logo & Hamburger */}
      <div className="navbar-logo-section">
        <Link to="/">
          <img className="logo" src={assets.Logo_final} alt="logo" />
        </Link>

        {/* Hamburger - mobile only (keeps original hamburger behaviour) */}
        {isMobile && !dashboardOpen && (
          <div
            className="hamburger"
            onClick={() => setDashboardOpen(true)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </div>

      {/* Desktop Menu */}
      {!isMobile && (
        <ul className="navbar-menu">
          <Link
            to="/"
            onClick={() => setMenu("home")}
            className={`nav-link ${menu === "home" ? "active" : ""}`}
          >
            Home
          </Link>
          <button
            onClick={() => scrollToHash("#footer", "contact")}
            className={`nav-link ${menu === "contact" ? "active" : ""}`}
          >
            Contact Us
          </button>
        </ul>
      )}

      {/* Mobile Dashboard */}
      {isMobile && dashboardOpen && (
        <div
          className={`overlay ${dashboardOpen ? "open" : ""}`}
          onClick={() => setDashboardOpen(false)}
        >
          <div className="dashboard" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              className="dashboard-close-btn"
              onClick={() => setDashboardOpen(false)}
            >
              ×
            </button>

            {/* Dashboard Buttons (Header items) - NO Categories button here */}
            <button onClick={() => navigate("/")}>Home</button>
            <button onClick={handleVisitClick}>Visit us</button>
            <button onClick={() => navigate("/consult-vet")}>Consult a Vet</button>
            <button onClick={() => navigate("/pharmacy")}>Pharmacy</button>
            <button onClick={() => navigate("/dog-boarding")}>Dog Boarding</button>
            <button onClick={() => navigate("/pet-accessories")}>Pet Accessories</button>
            <button onClick={() => navigate("/pet-grooming")}>Pet Grooming</button>

            {/* Search */}
            <button
              onClick={() => {
                setSearchActive(true);
                setDashboardOpen(false);
              }}
            >
              Search
            </button>

            {/* Cart */}
            <button
              onClick={() => {
                navigate("/cart");
                setDashboardOpen(false);
              }}
            >
              Cart
            </button>

            {/* Orders or Sign In */}
            {!token ? (
              <button
                onClick={() => {
                  setShowLogin(true);
                  setDashboardOpen(false);
                }}
              >
                Sign In
              </button>
            ) : (
              <>
                <button
                  onClick={() => {
                    navigate("/orders");
                    setDashboardOpen(false);
                  }}
                >
                  Orders
                </button>
                <button
                  onClick={() => {
                    handleLogout();
                    setDashboardOpen(false);
                  }}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Right Section */}
      <div className="navbar-right">
        {!searchActive && (
          <img
            src={assets.search_icon}
            alt="search"
            onClick={() => setSearchActive(true)}
          />
        )}

        {searchActive && (
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              className="search-close-btn"
              onClick={() => {
                setSearchTerm("");
                setSearchActive(false);
              }}
            >
              ×
            </button>
            {searchTerm && filteredResults.length > 0 && (
              <ul className="search-results">
                {filteredResults.map((item) => (
                  <li
                    key={item.food_id}
                    onClick={() => {
                      navigate(`/product/${item.food_id}`);
                      setSearchActive(false);
                      setSearchTerm("");
                    }}
                  >
                    <img src={item.food_image} alt={item.food_name} />
                    <div>
                      <p>{item.food_name}</p>
                      <small>{item.food_desc}</small>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <Link to="/cart" className="navbar-search-icon">
          <img src={assets.basket_cart} alt="cart" />
          <div className={getTotalCartAmount() > 0 ? "dot" : ""}></div>
        </Link>

        {!token ? (
          <button onClick={() => setShowLogin(true)}>Sign In</button>
        ) : (
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="profile" />
            <ul className="nav-profile-dropdown">
              <li onClick={()=> navigate('/myorders')}>
                <img src={assets.bagy_icon} alt="orders" />
                <p>Orders</p>
                <hr />
              </li>
              <li onClick={handleLogout}>
                <img src={assets.logout_icon} alt="logout" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>

      {isMobile && (
        <div className="mobile-home-btn" onClick={() => navigate("/")}>
          Home
        </div>
      )}
    </div>
  );
};

export default Navbar;
