import React, { useState } from "react";
import { Clock, Phone, Share2, Navigation2, Star } from "lucide-react";
import { useCart } from "../../providers/cartProvider";
import { useLocation, useNavigate } from "react-router-dom";
import "./RestaurantDetails.css";

const RestaurantDetails = () => {
  const { addToCart, incrementQuantity, decrementQuantity, cart } = useCart();
  const [expanded, setExpanded] = useState({});
  const location = useLocation();
  const navigate = useNavigate();
  const restaurant = location.state;

  const toggleDescription = (index) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const getQuantity = (id) => {
    const item = cart.find((item) => item.id === id);
    return item ? item.quantity : 0;
  };

  if (!restaurant) {
    return (
      <div className="error-message">
        <h2>No restaurant data available.</h2>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="restaurant-details">
      <div className="container">
        <div className="restaurant-header">
          <h1>{restaurant.name || "Restaurant"}</h1>
          <p>{restaurant.details?.cuisine || "Cuisine not available"}</p>
          <p>{restaurant.details?.location || "Location not available"}</p>

          <div className="ratings-container">
            {["dining", "delivery"].map((type) => (
              <div className="rating-box" key={type}>
                <div className="rating-score">
                  <Star />
                  <span>{restaurant.details?.rating?.[type] || "N/A"}</span>
                </div>
                <div className="rating-details">
                  <div>{restaurant.details?.reviews?.[type] || 0} Reviews</div>
                  <div>{type.charAt(0).toUpperCase() + type.slice(1)} Rating</div>
                </div>
              </div>
            ))}
          </div>

          <div className="action-buttons">
            <button>
              <Navigation2 />
              <span>Direction</span>
            </button>
            <button>
              <Share2 />
              <span>Share</span>
            </button>
          </div>
        </div>

        <div className="info-row">
          <div className="info-item">
            <Clock />
            <span>{restaurant.details?.timing || "Timing not available"}</span>
          </div>
          <div className="info-item">
            <Phone />
            <a href={`tel:${restaurant.details?.phone || ""}`}>
              {restaurant.details?.phone || "No contact"}
            </a>
          </div>
        </div>

        <div className="gallery-grid">
          {restaurant.details?.images?.map((image, index) => {
            const quantity = getQuantity(index);
            const isExpanded = expanded[index];

            return (
              <div key={index} className="gallery-item">
                <img
                  src={image}
                  alt={`${restaurant.name} food ${index + 1}`}
                  className="gallery-image"
                />
                <h3>{restaurant.details?.foodName?.[index] || "Food Item"}</h3>
                <p>
                  {isExpanded
                    ? restaurant.details?.foodDes?.[index] || "No description available."
                    : `${(restaurant.details?.foodDes?.[index] || "")
                        .split(".")[0]}...`}
                </p>
                <button onClick={() => toggleDescription(index)}>
                  {isExpanded ? "Read Less" : "Read More"}
                </button>

                <div className="quantity-control">
                  <button
                    onClick={() => decrementQuantity(index)}
                    disabled={quantity === 0}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button onClick={() => incrementQuantity(index)}>+</button>
                </div>

                <button
                  onClick={() =>
                    addToCart({
                      id: index,
                      name: restaurant.details?.foodName?.[index] || "Item",
                      price: 10, // Replace with dynamic price if available
                    })
                  }
                >
                  Add to Cart
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;
