import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';
import './Home.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Home = () => {
  const [recentRecipes, setRecentRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecentRecipes = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/recipes?limit=3&sortBy=newest`);
        if (response.data?.success) {
          setRecentRecipes(response.data.data);
        }
      } catch (err) {
        console.error('Error fetching recent recipes:', err);
        setError('Could not connect to the backend server. Make sure the server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecentRecipes();
  }, []);

  const categories = [
    { name: 'Breakfast', icon: '🥞', color: 'rgba(245, 158, 11, 0.15)', text: '#f59e0b' },
    { name: 'Lunch', icon: '🥗', color: 'rgba(16, 185, 129, 0.15)', text: '#10b981' },
    { name: 'Dinner', icon: '🍲', color: 'rgba(99, 102, 241, 0.15)', text: '#6366f1' },
    { name: 'Dessert', icon: '🍰', color: 'rgba(236, 72, 153, 0.15)', text: '#ec4899' },
    { name: 'Salad', icon: '🥗', color: 'rgba(34, 197, 94, 0.15)', text: '#22c55e' },
    { name: 'Snack', icon: '🍪', color: 'rgba(14, 165, 233, 0.15)', text: '#0ea5e9' }
  ];

  return (
    <div className="home-page fade-in">
      {/* Hero Section */}
      <section className="hero-section glass">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover & Share <br />
            <span className="gradient-text">Extraordinary Recipes</span>
          </h1>
          <p className="hero-description">
            Welcome to RecipeVerse, the ultimate social platform for food lovers. 
            Find curated culinary guides, post your signature dishes, and connect with a global community of home chefs.
          </p>
          <div className="hero-buttons">
            <Link to="/recipes" className="gradient-btn hero-btn">
              <span>Explore Recipes</span>
              <span className="btn-icon">🔍</span>
            </Link>
            <Link to="/recipes/new" className="btn-secondary hero-btn">
              <span>Share a Recipe</span>
              <span className="btn-icon">🍳</span>
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-circle-backdrop"></div>
          <img 
            src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800" 
            alt="Delicious cooking" 
            className="hero-image"
          />
        </div>
      </section>

      {/* Categories Section */}
      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">Find exactly what you're craving today</p>
        </div>
        <div className="categories-grid">
          {categories.map((cat) => (
            <Link 
              key={cat.name} 
              to={`/recipes?category=${cat.name}`} 
              className="category-card glass"
              style={{ '--cat-hover-color': cat.color, '--cat-text-color': cat.text }}
            >
              <span className="category-icon">{cat.icon}</span>
              <span className="category-name">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Recipes Section */}
      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">Recently Added Recipes</h2>
          <p className="section-subtitle">Fresh culinary ideas straight from our community chefs</p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading tasty updates...</p>
          </div>
        ) : error ? (
          <div className="error-card glass">
            <span className="error-icon">⚠️</span>
            <p className="error-text">{error}</p>
            <Link to="/recipes" className="gradient-btn error-action">
              Browse Recipes Offline
            </Link>
          </div>
        ) : recentRecipes.length === 0 ? (
          <div className="empty-state glass">
            <p>No recipes available yet. Be the first to share one!</p>
            <Link to="/recipes/new" className="gradient-btn mt-4">
              + Share a Recipe
            </Link>
          </div>
        ) : (
          <div className="recipes-grid">
            {recentRecipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
