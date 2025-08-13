import React from 'react';
import { Utensils, TruckIcon, Wine } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="breadcrumb">
          <span className="breadcrumb-item">Home</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-item">India</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-item active">Chennai Restaurants</span>
        </div>

        <div className="navigation-options">
          <button className="nav-option">
            <div className="icon-container">
              <Utensils /> 
            </div>
            <span>Dining Out</span>
          </button>

          <button className="nav-option active">
            <div className="icon-container">
              <TruckIcon />
            </div>
            <span>Delivery</span>
          </button>

          <button className="nav-option">
            <div className="icon-container">
              <Wine />
            </div>
            <span>Nightlife</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;