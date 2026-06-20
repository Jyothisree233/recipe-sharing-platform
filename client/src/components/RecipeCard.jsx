import React from 'react';
import { Link } from 'react-router-dom';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const { _id, title, category, cuisine, cookingTime, difficulty, image, author } = recipe;

  const getDifficultyClass = (diff) => {
    switch (diff?.toLowerCase()) {
      case 'easy': return 'badge-success';
      case 'hard': return 'badge-danger';
      default: return 'badge-primary';
    }
  };

  return (
    <div className="recipe-card card fade-in">
      <div className="card-image-wrapper">
        <img 
          src={image || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=800'} 
          alt={title} 
          className="card-image"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=800';
          }}
        />
        <div className="card-badges">
          <span className="badge badge-primary">{category}</span>
          <span className={`badge ${getDifficultyClass(difficulty)}`}>{difficulty}</span>
        </div>
      </div>
      <div className="card-content">
        <span className="card-cuisine">{cuisine} Cuisine</span>
        <h3 className="card-title">{title}</h3>
        
        <div className="card-meta">
          <div className="meta-item">
            <span className="meta-icon">⏱️</span>
            <span>{cookingTime} mins</span>
          </div>
          <div className="meta-item">
            <span className="meta-icon">👤</span>
            <span className="meta-author">By {author || 'Anonymous'}</span>
          </div>
        </div>
      </div>
      <div className="card-footer">
        <Link to={`/recipes/${_id}`} className="view-details-btn">
          <span>View Details</span>
          <span className="arrow">→</span>
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;
