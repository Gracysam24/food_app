import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Cart from "./components/Cart/Cart";

import { Home } from "./components/Home";
import Navbar from "./components/Navbar/Navbar";
import CartProvider from "./providers/cartProvider";

import "./App.css";
import RestaurantDetails from "./components/RestaurantDetails/RestaurantDetails";

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/restaurant" element={<RestaurantDetails />} />
            {/* <Route path="/restaurant/:id" element={<RestaurantDetails />} /> */}
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
