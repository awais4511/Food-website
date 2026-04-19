import React, { useEffect } from 'react';
import '../CSS/Menu.css';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts } from '../product/ProductSlice.jsx'
import menuItems from '../assets/food.js';

const Menu = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.products);

  useEffect(() => {
    dispatch(setProducts(menuItems));
  }, [dispatch]);

  return (
    <div className="menu-container">
      <h2>Our Menu</h2>
      <div className="menu-list">
        {products.map((item, index) => (
          <div key={index} className="menu-card">
            <img src={item.image} alt={item.name} className="menu-image" />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <strong>{item.price}</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
