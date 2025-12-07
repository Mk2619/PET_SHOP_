import React, { useContext, useState, useRef, useEffect, useCallback } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../Context/StoreContext';

const FoodItem = ({ image, name, price, discountedPrice, desc, id }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);
  const [expanded, setExpanded] = useState(false);
  const descRef = useRef(null);
  const [maxHeight, setMaxHeight] = useState('80px');

  const displayName = typeof name === 'object' ? name.food_name : name;
  const displayImage = typeof image === 'object' ? image.food_image : image || assets.placeholder_image;
  const displayPrice = typeof price === 'object' ? price.food_price : price;
  const displayDesc = typeof desc === 'object' ? desc.food_desc : desc;

  const displayDiscounted = discountedPrice && discountedPrice < displayPrice ? discountedPrice : displayPrice;
  const discountPercent = displayDiscounted < displayPrice
    ? Math.round(((displayPrice - displayDiscounted) / displayPrice) * 100)
    : 0;

  const quantity = cartItems[id]?.quantity || 0;

  const handleAdd = useCallback(() => addToCart(id), [id, addToCart]);
  const handleRemove = useCallback(() => removeFromCart(id), [id, removeFromCart]);

  useEffect(() => {
    if (descRef.current) {
      const height = expanded ? `${descRef.current.scrollHeight + 20}px` : '80px';
      setMaxHeight(height);
    }
  }, [expanded, displayDesc]);

  const showReadMore = displayDesc?.split(' ').length > 30;

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img
          className="food-item-image"
          src={displayImage}
          alt={`${displayName} image`}
          loading="lazy"
        />
        {discountPercent > 0 && (
          <div className="discount-triangle">
            <span>{discountPercent}% OFF</span>
          </div>
        )}
        {quantity === 0 ? (
          <img
            className="add"
            onClick={handleAdd}
            src={assets.add_icon_white}
            alt={`Add ${displayName} to cart`}
            aria-label={`Add ${displayName} to cart`}
          />
        ) : (
          <div className="food-item-counter">
            <img
              src={assets.remove_icon_red}
              onClick={handleRemove}
              alt="Remove item"
              aria-label={`Remove one ${displayName}`}
            />
            <p>{quantity}</p>
            <img
              src={assets.add_icon_green}
              onClick={handleAdd}
              alt="Add more"
              aria-label={`Add another ${displayName}`}
            />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{displayName}</p>
          <img src={assets.rating_starts} alt="Rating stars" loading="lazy" />
        </div>
        <p
          ref={descRef}
          className={`food-item-desc ${expanded ? 'expanded' : 'collapsed'}`}
          style={{ maxHeight }}
        >
          {displayDesc}
        </p>
        {showReadMore && (
          <button
            className="read-more-btn"
            onClick={() => setExpanded(!expanded)}
            aria-label={expanded ? 'Collapse description' : 'Expand description'}
          >
            {expanded ? 'Read Less' : 'Read More'}
          </button>
        )}
        <div className="price-container">
          {displayDiscounted < displayPrice && (
            <span className="original-price">₹{displayPrice}</span>
          )}
          <span className="discounted-price">₹{displayDiscounted}</span>
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
