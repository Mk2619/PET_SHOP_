import React, { useContext, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { food_list, assets } from "../../assets/assets";
import { StoreContext } from "../../Context/StoreContext";
import "./ProductPage.css";

const ProductPage = () => {
  const { id } = useParams();
  const foodId = parseInt(id);
  const product = food_list.find((item) => item.food_id === foodId);
  const { addToCart } = useContext(StoreContext);
  const [quantity, setQuantity] = useState(1);
  const [bounce, setBounce] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const navigate = useNavigate();

  if (!product) {
    return <h2 style={{ padding: "20px" }}>Product not found!</h2>;
  }

  const relatedProducts = food_list.filter(
    (item) =>
      item.food_category === product.food_category &&
      item.food_id !== product.food_id
  );

  const changeQuantity = (newQty) => {
    setQuantity(newQty);
    setBounce(true);
    setTimeout(() => setBounce(false), 300);
  };

  const handleAddToCart = () => {
    addToCart(product.food_id, quantity); // Updated: pass food_id and quantity
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  return (
    <div className="product-page">
      {showNotification && (
        <div className="cart-notification">Added to Cart!</div>
      )}

      <div className="breadcrumb">
        <Link to="/">Home</Link> &gt;{" "}
        <Link to={`/category/${product.food_category}`}>
          {product.food_category}
        </Link>{" "}
        &gt; <span>{product.food_name}</span>
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>
        &larr; Back
      </button>

      <div className="product-main">
        <div className="product-image">
          <img src={product.food_image} alt={product.food_name} />
        </div>

        <div className="product-details">
          <h1>{product.food_name}</h1>
          <p className="product-category">{product.food_category}</p>

          <div className="product-rating">
            <img src={assets.rating_starts} alt="rating" />
            <span>4.5</span>
          </div>

          <p className="product-price">₹ {product.food_price}</p>
          <p className="product-desc">{product.food_desc}</p>

          <div className="quantity-selector">
            <button
              onClick={() => changeQuantity(quantity > 1 ? quantity - 1 : 1)}
            >
              -
            </button>
            <span className={bounce ? "bounce" : ""}>{quantity}</span>
            <button onClick={() => changeQuantity(quantity + 1)}>+</button>
          </div>

          <button onClick={handleAddToCart}>Add to Cart</button>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>Related Products</h2>
          <div className="related-grid">
            {relatedProducts.map((item) => (
              <div
                key={item.food_id}
                className="related-card"
                onClick={() => navigate(`/product/${item.food_id}`)}
              >
                <img src={item.food_image} alt={item.food_name} />
                <p>{item.food_name}</p>
                <p>₹ {item.food_price}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;
