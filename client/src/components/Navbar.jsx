import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar glass">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🍳</span>
          <span className="logo-text gradient-text">RecipeVerse</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          <Link to="/recipes" className={`nav-link ${isActive('/recipes')}`}>Browse Recipes</Link>
          <Link to="/recipes/new" className="gradient-btn nav-btn">
            <span>+ Share Recipe</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
