import React, { useContext, useState } from "react";
import "./Accessories.css";
import { StoreContext } from "../../Context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";
import { useNavigate } from "react-router-dom";

const Accessories = () => {
  const { accessories_list } = useContext(StoreContext);
  const [category, setCategory] = useState("Dog Accessories");
  const navigate = useNavigate();

  const filteredProducts = accessories_list.filter(
    (item) => item.category === category
  );

  return (
    <div className="food-display" id="accessories-display">
      {/* Back Button below header/logo */}
      <div style={{ marginTop: "20px", marginBottom: "20px" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "8px 12px",
            backgroundColor: "#f0f0f0",
            border: "1px solid #ccc",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          ← Back
        </button>
      </div>

      <h2>Accessories</h2>
      <div className="accessories-categories">
        <button
          className={category === "Dog Accessories" ? "active" : ""}
          onClick={() => setCategory("Dog Accessories")}
        >
          Dog Accessories
        </button>
        <button
          className={category === "Cat Accessories" ? "active" : ""}
          onClick={() => setCategory("Cat Accessories")}
        >
          Cat Accessories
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

export default Accessories;
