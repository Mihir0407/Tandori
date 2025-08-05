import React, { useState, useEffect } from 'react';
import './Hero.css';

import banner1 from '../assets/Banner1.png';
import banner2 from '../assets/Banner2.png';
import banner3 from '../assets/Banner3.png';

const images = [banner1, banner2, banner3];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero fade"
      id="hero"
      style={{ backgroundImage: `url(${images[currentImage]})` }}
    >
      <div className="hero-text">
        <h1>Welcome to Tandoori Flame</h1>
        <p>Experience authentic Indian cuisine like never before.</p>
        <a href="#menu" className="btn">Explore Menu</a>
      </div>
    </section>
  );
};

export default Hero;
