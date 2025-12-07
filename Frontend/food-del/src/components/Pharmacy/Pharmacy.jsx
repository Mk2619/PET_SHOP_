import React, { useContext, useState } from "react";
import "./Pharmacy.css";
import { StoreContext } from "../../Context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";
import { useNavigate } from "react-router-dom";

const Pharmacy = () => {
  const { pharmacy_list } = useContext(StoreContext);
  const [category, setCategory] = useState("Dog Medication");
  const navigate = useNavigate();

  const filteredProducts = pharmacy_list.filter(
    (item) => item.category === category
  );

  return (
    <div className="food-display" id="pharmacy-display">
      {/* Fixed Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          // position: "fixed",
          top: "20px",
          left: "20px",
          zIndex: 9999,
          padding: "8px 12px",
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold",
          boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
        }}
      >
        ← Back
      </button>

      <h2>Pharmacy</h2>

      <div className="pharmacy-categories">
        <button
          className={category === "Dog Medication" ? "active" : ""}
          onClick={() => setCategory("Dog Medication")}
        >
          Dog Medication
        </button>
        <button
          className={category === "Cat Medication" ? "active" : ""}
          onClick={() => setCategory("Cat Medication")}
        >
          Cat Medication
        </button>
      </div>

      <div className="food-display-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <FoodItem
              key={item.id}
              image={item.image}
              name={item.name}
              desc={item.description}
              price={item.price}
              id={item.id}
            />
          ))
        ) : (
          <p>No products available.</p>
        )}
      </div>
    </div>
  );
};

export default Pharmacy;
