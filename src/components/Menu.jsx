import React from 'react';
import './Menu.css';

const menuItems = [
  { name: 'Butter Chicken', price: '₹250' },
  { name: 'Paneer Tikka', price: '₹200' },
  { name: 'Tandoori Roti', price: '₹25' },
  { name: 'Dal Makhani', price: '₹180' },
];

const Menu = () => {
  return (
    <section className="menu" id="menu">
      <h2>Our Menu</h2>
      <div className="menu-items">
        {menuItems.map((item, index) => (
          <div className="menu-item" key={index}>
            <h4>{item.name}</h4>
            <span>{item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
