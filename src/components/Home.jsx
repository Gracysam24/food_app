import React from 'react'
import Header from './Header/Header';
import TopBrands from './TopBrands/TopBrands';

export const Home = () => {
  return (
    <div>
     
      <Header />
      <main className="main-content">
        <div className="filters">
          <button className="filter-button">
            <span>Filters</span>
          </button>
          <button className="filter-button">Pure Veg</button>
          <button className="filter-button">
            <span>Cuisines</span>
          </button>
        </div>
        <TopBrands />
      </main>
    </div>
  );
}
