import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import Header from './Header';
import './ProductListing.css';

function ProductListing() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const plants = [
    // Air Purifying Plants
    {
      id: 1,
      name: 'Snake Plant',
      price: 15,
      category: 'Air Purifying',
      thumbnail: 'https://images.unsplash.com/photo-1593482892290-74d0c5f1d5c2?w=400'
    },
    {
      id: 2,
      name: 'Spider Plant',
      price: 12,
      category: 'Air Purifying',
      thumbnail: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400'
    },
    // Low Light Plants
    {
      id: 3,
      name: 'Pothos',
      price: 10,
      category: 'Low Light',
      thumbnail: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400'
    },
    {
      id: 4,
      name: 'ZZ Plant',
      price: 18,
      category: 'Low Light',
      thumbnail: 'https://images.unsplash.com/photo-1632207691143-643e2bc403d7?w=400'
    },
    // Succulents
    {
      id: 5,
      name: 'Aloe Vera',
      price: 14,
      category: 'Succulent',
      thumbnail: 'https://images.unsplash.com/photo-1509937528035-ad76254b0356?w=400'
    },
    {
      id: 6,
      name: 'Jade Plant',
      price: 16,
      category: 'Succulent',
      thumbnail: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400'
    }
  ];

  const isInCart = (plantId) => {
    return cartItems.some(item => item.id === plantId);
  };

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  const categories = ['Air Purifying', 'Low Light', 'Succulent'];

  return (
    <div>
      <Header />
      <div className="product-listing">
        <h1>Our Plants Collection</h1>
        
        {categories.map(category => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category} Plants</h2>
            <div className="plants-grid">
              {plants
                .filter(plant => plant.category === category)
                .map(plant => (
                  <div key={plant.id} className="plant-card">
                    <img 
                      src={plant.thumbnail} 
                      alt={plant.name}
                      className="plant-image"
                    />
                    <h3 className="plant-name">{plant.name}</h3>
                    <p className="plant-price">${plant.price}</p>
                    <button
                      className={`add-to-cart-btn ${isInCart(plant.id) ? 'disabled' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.id)}
                    >
                      {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductListing;