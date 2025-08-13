import React, { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import RestaurantDetails from '../RestaurantDetails/RestaurantDetails';
import './TopBrands.css';
import { useNavigate } from 'react-router-dom';


const brands = [
  {
    logo: "https://images.unsplash.com/photo-1633237308525-cd587cf71926?w=200&h=200&fit=crop",
    name: "SS Hyderabad Biryani",
    time: "29 min",
    details: {
      cuisine: "Biryani, North Indian, Chinese",
      location: "Nungambakkam, Chennai",
      rating: { dining: 4.1, delivery: 3.9 },
      reviews: { dining: 228, delivery: 3409 },
      phone: "+919876543210",
      timing: "11am – 11pm (Today)",
      images: [
        "https://images.unsplash.com/photo-1633237308525-cd587cf71926?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&h=600&fit=crop",
      ],
      foodName: ["Briyani", "Salad", "dessert"],
      foodDes: [
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
      ],
    },
  },
  {
    logo: "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?w=200&h=200&fit=crop",
    name: "KFC",
    time: "15 min",
    details: {
      cuisine: "Burger, Fast Food, Rolls",
      location: "Park Town, Chennai",
      rating: { dining: 4.1, delivery: 3.7 },
      reviews: { dining: 228, delivery: 3409 },
      phone: "+918042754444",
      timing: "11am – 11pm (Today)",
      images: [
        "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800&h=600&fit=crop",
      ],
      foodName: ["Briyani", "Salad", "dessert"],
      foodDes: [
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
      ],
    },
  },
  {
    logo: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop",
    name: "Sangeetha Veg Restaurant",
    time: "25 min",
    details: {
      cuisine: "South Indian, North Indian, Chinese",
      location: "Gandhi Irwin Road, Chennai",
      rating: { dining: 4.3, delivery: 4.1 },
      reviews: { dining: 312, delivery: 2890 },
      phone: "+919876543211",
      timing: "7am – 11pm (Today)",
      images: [
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop",
      ],
      foodName: ["Briyani", "Salad", "dessert"],
      foodDes: [
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
      ],
    },
  },
  {
    logo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop",
    name: "Domino's Pizza",
    time: "23 min",
    details: {
      cuisine: "Pizza, Fast Food, Beverages",
      location: "Anna Nagar, Chennai",
      rating: { dining: 4.0, delivery: 3.9 },
      reviews: { dining: 156, delivery: 4521 },
      phone: "+919876543212",
      timing: "11am – 11pm (Today)",
      images: [
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1571066811602-716837d681de?w=800&h=600&fit=crop",
      ],
      foodName: ["Briyani", "Salad", "dessert"],
      foodDes: [
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
      ],
    },
  },
  {
    logo: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200&h=200&fit=crop",
    name: "Geetham Veg Restaurant",
    time: "27 min",
    details: {
      cuisine: "South Indian, Chinese",
      location: "T. Nagar, Chennai",
      rating: { dining: 4.2, delivery: 4.0 },
      reviews: { dining: 189, delivery: 2156 },
      phone: "+919876543213",
      timing: "8am – 11pm (Today)",
      images: [
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1567337710282-00832b415979?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&h=600&fit=crop",
      ],
      foodName: ["Briyani", "Salad", "dessert"],
      foodDes: [
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, animi rerum officia natus cum a velit culpa tempora ullam minus?",
      ],
    },
  },
];

const NextArrow = ({ onClick }) => (
  <button className="slider-arrow next" onClick={onClick}>
    <ChevronRight />
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button className="slider-arrow prev" onClick={onClick}>
    <ChevronLeft />
  </button>
);

const TopBrands = () => {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const navigate = useNavigate();

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    centerMode: true, 
    centerPadding: "10px",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  }; 

  return (
    <>
      <div className="top-brands">
        <div className="container">
          <h2 className="brands-title">Top brands for you</h2>
          <div className="slider-container">
            {/* <Slider {...settings}>
              {brands.map((brand, index) => (
                <div key={index} className="brand-card">
                  <div onClick={() => setSelectedRestaurant(brand)}>
                    
                    <div className="brand-image-container">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="brand-image"
                      />
                    </div>
                    <div className="brand-info">
                      <h3 className="brand-name">{brand.name}</h3>
                      <p className="brand-time">{brand.time}</p>
                      
                    </div>
                  </div>
                </div>
              ))}
            </Slider> */}
            <Slider {...settings}>
              {brands.map((brand, index) => (
                <div key={index} className="brand-card">
                  <div onClick={() => navigate('/restaurant', { state: brand })}>
                    <div className="brand-image-container">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="brand-image"
                      />
                    </div>
                    <div className="brand-info">
                      <h3 className="brand-name">{brand.name}</h3>
                      <p className="brand-time">{brand.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      {selectedRestaurant && (
        <RestaurantDetails 
          restaurant={{
            name: selectedRestaurant.name,
            ...selectedRestaurant.details
          }}
          onClose={() => setSelectedRestaurant(null)}
        />
      )}
    </>
  );
};

export default TopBrands;