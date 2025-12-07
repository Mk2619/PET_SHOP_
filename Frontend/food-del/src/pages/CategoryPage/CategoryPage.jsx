import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { StoreContext } from "../../Context/StoreContext";
import "./CategoryPage.css";

const CategoryPage = () => {
  const { category } = useParams();
  const { food_list } = useContext(StoreContext);
  const navigate = useNavigate();

  // Filter products by category
  const categoryProducts = food_list.filter(
    (item) => item.food_category.toLowerCase() === category.toLowerCase()
  );

  if (categoryProducts.length === 0) {
    return <h2 style={{ padding: "20px" }}>No products found in {category}!</h2>;
  }

  return (
    <div className="category-page">
      <h1 className="category-title">{category}</h1>
      <div className="category-grid">
        {categoryProducts.map((item) => (
          <div
            key={item.food_id}
            className="category-card"
            onClick={() => navigate(`/product/${item.food_id}`)}
          >
            <img src={item.food_image} alt={item.food_name} />
            <p className="product-name">{item.food_name}</p>
            <p className="product-price">₹ {item.food_price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
