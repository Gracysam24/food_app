import React, { useState } from "react";
import { Search, MapPin, User2Icon, ShoppingCart } from "lucide-react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { useCart } from "../../providers/cartProvider"; // Import the CartProvider context

const Navbar = () => {
  const [isUserDropdownVisible, setIsUserDropdownVisible] = useState(false);
  const { cart } = useCart(); // Access cart state
  const navigate = useNavigate();

  const toggleUserDropdown = () => {
    setIsUserDropdownVisible(!isUserDropdownVisible);
  };

  const toggleCartDropdown = () => {
    navigate("/cart");
  };

  // Calculate total number of items in the cart
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <div className="nav-left">
            <h1 className="logo">zomato</h1>

            <div className="search-container">
              <div className="location-selector">
                <MapPin className="location-icon" />
                <select className="location-select">
                  <option>Chennai</option>
                  <option>Mumbai</option>
                  <option>Delhi</option>
                </select>
              </div>

              <div className="search-box">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search for restaurant, cuisine or a dish"
                  className="search-input"
                />
              </div>
            </div>
          </div>

          <div className="auth-buttons">
            <div className="cart-icon-container" onClick={toggleCartDropdown}>
              <ShoppingCart className="cart-icon" />
              {totalItems > 0 && (
                <span className="cart-count">{totalItems}</span> // Show item count
              )}
            </div>

            <div className="user-icon-container" onClick={toggleUserDropdown}>
              <User2Icon className="user-icon" />
              {isUserDropdownVisible && (
                <div className="dropdown user-dropdown">
                  <p className="dropdown-item">Hello, User!</p>
                  <button className="dropdown-item">Profile</button>
                  <button className="dropdown-item">Logout</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
