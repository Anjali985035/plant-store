import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-overlay">
        <div className="landing-content">
          <h1 className="company-name">Paradise Nursery</h1>
          <p className="company-description">
            Welcome to Paradise Nursery, where green meets serenity! We are passionate about 
            bringing nature closer to you. Our mission is to provide the finest selection of 
            houseplants that will transform your living space into a lush, vibrant paradise. 
            From easy-care succulents to exotic tropical plants, we have something for every 
            plant lover. Let us help you create your own indoor garden oasis!
          </p>
          <button 
            className="get-started-btn"
            onClick={() => navigate('/products')}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;