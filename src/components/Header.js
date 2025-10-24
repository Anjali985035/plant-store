import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const totalItems = useSelector(state => state.cart.totalItems);

  return (
    <header className="header">
      <div className="header-content">
        <h2 className="logo" onClick={() => navigate('/')}>
          Paradise Nursery
        </h2>
        
        <nav className="nav-links">
          <button onClick={() => navigate('/products')} className="nav-btn">
            Products
          </button>
          <button onClick={() => navigate('/cart')} className="nav-btn cart-btn">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{totalItems}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;