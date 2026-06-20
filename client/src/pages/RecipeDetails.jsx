import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './RecipeDetails.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Checklist states for ingredients
  const [checkedIngredients, setCheckedIngredients] = useState({});

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/recipes/${id}`);
        if (response.data?.success) {
          setRecipe(response.data.data);
          setError(null);
        }
      } catch (err) {
        console.error('Error fetching recipe:', err);
        setError('Recipe not found or server is unreachable.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you absolutely sure you want to delete this recipe?')) {
      try {
        const response = await axios.delete(`${API_BASE_URL}/recipes/${id}`);
        if (response.data?.success) {
          alert('Recipe deleted successfully!');
          navigate('/recipes');
        }
      } catch (err) {
        console.error('Error deleting recipe:', err);
        alert('Failed to delete recipe. Please try again.');
      }
    }
  };

  const toggleIngredient = (index) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const getDifficultyClass = (diff) => {
    switch (diff?.toLowerCase()) {
      case 'easy': return 'badge-success';
      case 'hard': return 'badge-danger';
      default: return 'badge-primary';
    }
  };

  if (loading) {
    return (
      <div className="loading-container details-loading">
        <div className="loading-spinner"></div>
        <p>Polishing the silverware...</p>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="error-card glass details-error fade-in">
        <span className="error-icon">⚠️</span>
        <p>{error || 'Recipe could not be loaded.'}</p>
        <Link to="/recipes" className="gradient-btn mt-4">
          Back to Recipes
        </Link>
      </div>
    );
  }

  const { title, description, ingredients, instructions, category, cuisine, cookingTime, difficulty, image, author, createdAt } = recipe;

  return (
    <div className="recipe-details-page fade-in">
      <Link to="/recipes" className="back-link">
        ← Back to Recipes
      </Link>

      <div className="recipe-header-container">
        <div className="recipe-banner-image-wrapper">
          <img 
            src={image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=1200'} 
            alt={title} 
            className="recipe-banner-image"
          />
        </div>
        
        <div className="recipe-title-card glass">
          <div className="recipe-meta-badges">
            <span className="badge badge-primary">{category}</span>
            <span className={`badge ${getDifficultyClass(difficulty)}`}>{difficulty}</span>
            <span className="badge badge-primary">{cuisine} Cuisine</span>
          </div>
          <h1 className="recipe-title">{title}</h1>
          <p className="recipe-description">{description}</p>
          
          <div className="recipe-stats-row">
            <div className="stat-card">
              <span className="stat-icon">⏱️</span>
              <div className="stat-info">
                <span className="stat-label">Cooking Time</span>
                <span className="stat-value">{cookingTime} mins</span>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">👤</span>
              <div className="stat-info">
                <span className="stat-label">Shared By</span>
                <span className="stat-value">{author || 'Anonymous'}</span>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">📅</span>
              <div className="stat-info">
                <span className="stat-label">Added On</span>
                <span className="stat-value">{new Date(createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="recipe-actions">
            <Link to={`/recipes/${id}/edit`} className="btn-secondary edit-action-btn">
              <span>✏️ Edit Recipe</span>
            </Link>
            <button onClick={handleDelete} className="btn-secondary delete-action-btn">
              <span>🗑️ Delete Recipe</span>
            </button>
          </div>
        </div>
      </div>

      <div className="recipe-body-grid">
        {/* Ingredients section */}
        <div className="recipe-body-card glass">
          <h2 className="body-section-title">
            <span className="title-icon">🛒</span> Ingredients
          </h2>
          <p className="section-note">Check items off as you gather them:</p>
          <ul className="ingredients-list">
            {ingredients.map((ing, idx) => (
              <li 
                key={idx} 
                className={`ingredient-item ${checkedIngredients[idx] ? 'checked' : ''}`}
                onClick={() => toggleIngredient(idx)}
              >
                <div className="checkbox-indicator">
                  {checkedIngredients[idx] ? '✓' : ''}
                </div>
                <span className="ingredient-text">{ing}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions section */}
        <div className="recipe-body-card glass">
          <h2 className="body-section-title">
            <span className="title-icon">👩‍🍳</span> Instructions
          </h2>
          <ol className="instructions-list">
            {instructions.map((step, idx) => (
              <li key={idx} className="instruction-step">
                <div className="step-number">{idx + 1}</div>
                <div className="step-content">
                  <p>{step}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
