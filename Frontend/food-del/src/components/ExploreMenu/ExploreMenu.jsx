import React, { useContext, useState } from 'react';
import './ExploreMenu.css';
import { StoreContext } from '../../Context/StoreContext';

const ExploreMenu = ({ category, setCategory }) => {
  const { menu_list } = useContext(StoreContext);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="explore-menu" id="explore-menu">
      <div className="explore-menu-header">
        <h1>Explore our categories</h1>

        {/* Menu Button for Mobile */}
        <button
          className="menu-button"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          Menu
        </button>
      </div>

      <p className="explore-menu-text">
        Choose from a diverse menu featuring a delectable array of pet food.
        Our mission is to satisfy your pet’s needs and elevate your shopping experience.
      </p>

      {/* Sidebar for Mobile */}
      <div className={`explore-menu-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={() => setIsSidebarOpen(false)}>
          ×
        </button>
        <div className="explore-menu-list">
          {menu_list.map((item, index) => (
            <div
              onClick={() => {
                setCategory((prev) =>
                  prev === item.menu_name ? 'All' : item.menu_name
                );
                setIsSidebarOpen(false);
              }}
              key={index}
              className="explore-menu-list-item"
            >
              <img
                src={item.menu_image}
                className={category === item.menu_name ? 'active' : ''}
                alt={item.menu_name}
              />
              <p>{item.menu_name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop horizontal list */}
      <div className="explore-menu-list desktop-list">
        {menu_list.map((item, index) => (
          <div
            onClick={() =>
              setCategory((prev) =>
                prev === item.menu_name ? 'All' : item.menu_name
              )
            }
            key={index}
            className="explore-menu-list-item"
          >
            <img
              src={item.menu_image}
              className={category === item.menu_name ? 'active' : ''}
              alt={item.menu_name}
            />
            <p>{item.menu_name}</p>
          </div>
        ))}
      </div>

      <hr />
    </div>
  );
};

export default ExploreMenu;
