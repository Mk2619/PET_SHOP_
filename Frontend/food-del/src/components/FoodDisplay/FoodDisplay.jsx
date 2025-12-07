import React, { useContext, useMemo } from 'react';
import './FoodDisplay.css';
import FoodItem from '../FoodItem/FoodItem';
import { StoreContext } from '../../Context/StoreContext';

const FoodDisplay = ({ category }) => {
  const { food_list, pharmacy_list } = useContext(StoreContext);
  const allProducts = [...food_list, ...pharmacy_list];

  const filteredItems = useMemo(() => {
    return allProducts.filter(
      (item) =>
        category === 'All' ||
        category === item.food_category ||
        category === item.category
    );
  }, [allProducts, category]);

  const fallbackImage = '/assets/default_product.png';

  return (
    <div className="food-display" id="food-display">
      <h2 className="food-display-title">
        {category === 'All' ? 'Top Products' : `${category} Products`}
      </h2>
      <div className="food-display-list">
        {filteredItems.length === 0 ? (
          <p className="no-products">No products available in this category.</p>
        ) : (
          filteredItems.map((item) => {
            const isFood = item.food_id !== undefined;
            const key = isFood ? `food-${item.food_id}` : `pharmacy-${item.id}`;
            const id = isFood ? item.food_id : item.id;
            const image = item.food_image || item.image || fallbackImage;
            const name = item.food_name || item.name || '';
            const desc = item.food_desc || item.desc || '';
            const price = item.food_price || item.price || 0;
            const discountedPrice = item.discountedPrice || 0;

            return (
              <FoodItem
                key={key}
                id={id}
                image={image}
                name={name}
                desc={desc}
                price={price}
                discountedPrice={discountedPrice}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
