import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';
import AppDownload from '../../components/AppDownload/AppDownload';

const Home = () => {
  const [category, setCategory] = useState("All");

  return (
    <>
      <Header />
      {/* Add id so Navbar can scroll here */}
      <div id="explore-menu">
        <ExploreMenu setCategory={setCategory} category={category} />
        <FoodDisplay category={category} />
      </div>

      {/* Footer section */}
      <div id="footer">
        <AppDownload />
      </div>
    </>
  );
};

export default Home;
