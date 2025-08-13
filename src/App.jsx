// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Navbar from "./components/Navbar/Navbar";

// import "./App.css";
// import { Home } from "./components/Home";
// import { Cart } from "./components/Card/Card";

// function App() {
//   return (
//     <Router>
//       <div className="app">
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/cart" element={<Cart />} />
      
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import Cart from "./components/Cart/Cart";
// import CartProvider from "./components/context/CartContext";
// import { Home } from "./components/Home";
// import Navbar from "./components/Navbar/Navbar";
// import Header from "./components/Header/Header";
// import RestaurantDetails from "./components/RestaurantDetails/RestaurantDetails";
// import TopBrands from "./components/TopBrands/TopBrands";

// import "./App.css";

// function App() {
//   return (
//     <CartProvider>
//       <Router>
//         <div className="app">
//           <Navbar /> {/* Navbar will be rendered globally */}
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/cart" element={<Cart />} />
//           </Routes>
//           <Header /> {/* Global component */}
//           <RestaurantDetails /> {/* Global component */}
//           <TopBrands /> {/* Global component */}
//         </div>
//       </Router>
//     </CartProvider>
//   );
// }

// export default App;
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
          </Routes>
        </div>
      </Router>
       </CartProvider>
   
  );
}

export default App;
