import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-page glass fade-in">
      <span className="not-found-emoji">🍳💥</span>
      <h1 className="not-found-code">404</h1>
      <h2 className="not-found-title">Recipe Not Found!</h2>
      <p className="not-found-desc">
        Oops! It seems like this recipe got burned or hasn't been added to our menu yet. 
        Let's get you back to the main kitchen.
      </p>
      <Link to="/" className="gradient-btn back-home-btn">
        Return to Home Page
      </Link>
    </div>
  );
};

export default NotFound;
