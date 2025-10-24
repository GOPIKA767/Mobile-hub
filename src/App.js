import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

import './App.css';
import mobile1 from './mobile1.jpg';
import mobile2 from './mobile2.jpg';
import mobile3 from './mobile3.jpg';
import mobile4 from './mobile4.jpg';
import mobile5 from './mobile5.jpg';
import mobile6 from './mobile6.jpg';
import mobile7 from './mobile7.jpg';
import PaymentPage from './PaymentPage'; 
import './PaymentPage.css'; 
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';


function Home({ cart, setCart, setSelectedMobile, mobiles, handleAddToCart }) {
  const navigate = useNavigate();

  const handleMobileClick = (mobile) => {
    setSelectedMobile(mobile);
  };

  const handleBuyNow = (mobile) => {
    navigate('/payment', { state: { mobile } }); 
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Mobile Hub</h1>
        <p>Your ultimate destination for the latest smartphones!</p>
      </header>

      <section className="mobiles">
        {mobiles.map((mobile) => (
          <div key={mobile.name} className="mobile-card" onClick={() => handleMobileClick(mobile)}>
            <img src={mobile.image} alt={mobile.name} />
            <h2>{mobile.name}</h2>
            <p>{mobile.description}</p>
            <p>${mobile.price}</p>
            <button onClick={(e) => { e.stopPropagation(); handleAddToCart(mobile.name); }}>Add to Cart</button>
          </div>
        ))}
      </section>

      <section className="cart">
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p>No items in your cart yet.</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item}
                {/* No Remove button changes */}
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="footer">
        <p>© 2025 Mobile Hub. All rights reserved.</p>
        <p>
          <a href="/about">About Us</a> | <a href="/contact">Contact Us</a>
        </p>
      </footer>

      {/* Modal Section */}
      {setSelectedMobile && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={() => setSelectedMobile(null)}>&times;</span>
            <img src={setSelectedMobile.image} alt={setSelectedMobile.name} />
            <h2>{setSelectedMobile.name}</h2>
            <p>{setSelectedMobile.description}</p>
            <p><strong>Price: ${setSelectedMobile.price}</strong></p>
            <button onClick={() => handleBuyNow(setSelectedMobile)}>Buy Now</button>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [ setSelectedMobile] = useState(null);

  const mobiles = [
    {
      name: 'Galaxy S24 Ultra',
      description: 'Epic Camera | Stunning Display | Power Packed',
      image: mobile1,
      price: 1200,
    },
    {
      name: 'iPhone 15 Pro',
      description: 'Super Retina Display | Dynamic Island | A17 Chip',
      image: mobile2,
      price: 1000,
    },
    {
      name: 'OnePlus 12',
      description: 'Fast & Smooth | HyperBoost Gaming | Hasselblad Camera',
      image: mobile3,
      price: 900,
    },
    {
      name: 'Google Pixel 8 Pro',
      description: 'AI-Powered Camera | Stunning Design | Smooth Performance',
      image: mobile4,
      price: 950,
    },
    {
      name: 'Xiaomi 13 Pro',
      description: 'Ultra-Clear Camera | Immersive Display | Snapdragon 8 Gen 2',
      image: mobile5,
      price: 850,
    },
    {
      name: 'Oppo Find X6 Pro',
      description: 'SuperFast Charging | Ultra-High Resolution | Snapdragon 8 Gen 2',
      image: mobile6,
      price: 1050,
    },
    {
      name: 'Nothing 2a',
      description: 'SuperFast Charging | Ultra-High Resolution | Snapdragon 8 Gen 2',
      image: mobile7,
      price: 800,
    },
  ];

  const handleAddToCart = (mobileName) => {
    setCart([...cart, mobileName]);
  };

  return (
    <Router>
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/signup">signup</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
          <li>
            <Link to="/payment">Payment</Link>
          </li>
        </ul>
      </nav>
 </div>
    <Routes>
    <Route path="/" element={<Home 
      cart={cart} 
      setCart={setCart} 
      mobiles={mobiles} 
      setSelectedMobile={setSelectedMobile} 
      handleAddToCart={handleAddToCart} 
    />} />
    <Route path="/payment" element={<PaymentPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignupPage />} />
  </Routes>
  </Router>
  );
}

export default App;            