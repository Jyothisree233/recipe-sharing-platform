import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './AddRecipe.css'; // Reuses styling from AddRecipe

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const EditRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [cookingTime, setCookingTime] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [category, setCategory] = useState('Other');
  const [cuisine, setCuisine] = useState('Other');
  const [image, setImage] = useState('');
  const [author, setAuthor] = useState('');
  const [ingredients, setIngredients] = useState(['']);
  const [instructions, setInstructions] = useState(['']);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/recipes/${id}`);
        if (response.data?.success) {
          const r = response.data.data;
          setTitle(r.title || '');
          setDescription(r.description || '');
          setCookingTime(r.cookingTime || '');
          setDifficulty(r.difficulty || 'Medium');
          setCategory(r.category || 'Other');
          setCuisine(r.cuisine || 'Other');
          setImage(r.image || '');
          setAuthor(r.author || '');
          setIngredients(r.ingredients && r.ingredients.length > 0 ? r.ingredients : ['']);
          setInstructions(r.instructions && r.instructions.length > 0 ? r.instructions : ['']);
          setError(null);
        }
      } catch (err) {
        console.error('Error fetching recipe for edit:', err);
        setValidationErrors(['Failed to load recipe details. Make sure the server is online.']);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  // Ingredient dynamic list actions
  const handleIngredientChange = (idx, value) => {
    const updated = [...ingredients];
    updated[idx] = value;
    setIngredients(updated);
  };

  const addIngredientField = () => {
    setIngredients([...ingredients, '']);
  };

  const removeIngredientField = (idx) => {
    if (ingredients.length === 1) return;
    const updated = ingredients.filter((_, i) => i !== idx);
    setIngredients(updated);
  };

  // Instruction dynamic list actions
  const handleInstructionChange = (idx, value) => {
    const updated = [...instructions];
    updated[idx] = value;
    setInstructions(updated);
  };

  const addInstructionField = () => {
    setInstructions([...instructions, '']);
  };

  const removeInstructionField = (idx) => {
    if (instructions.length === 1) return;
    const updated = instructions.filter((_, i) => i !== idx);
    setInstructions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationErrors([]);

    const filteredIngredients = ingredients.map(i => i.trim()).filter(Boolean);
    const filteredInstructions = instructions.map(i => i.trim()).filter(Boolean);

    let errors = [];
    if (!title.trim()) errors.push("Recipe title is required.");
    if (!description.trim()) errors.push("Recipe description is required.");
    if (filteredIngredients.length === 0) errors.push("At least one ingredient is required.");
    if (filteredInstructions.length === 0) errors.push("At least one instruction step is required.");
    if (!cookingTime || Number(cookingTime) <= 0) errors.push("Cooking time must be a valid positive number.");

    if (errors.length > 0) {
      setValidationErrors(errors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        title: title.trim(),
        description: description.trim(),
        ingredients: filteredIngredients,
        instructions: filteredInstructions,
        cookingTime: Number(cookingTime),
        difficulty,
        category,
        cuisine,
        image: image.trim() || undefined,
        author: author.trim() || undefined,
      };

      const response = await axios.put(`${API_BASE_URL}/recipes/${id}`, payload);
      if (response.data?.success) {
        alert('Recipe updated successfully!');
        navigate(`/recipes/${id}`);
      }
    } catch (err) {
      console.error('Error updating recipe:', err);
      const backendError = err.response?.data?.errors || [err.response?.data?.message || 'Could not connect to the backend server.'];
      setValidationErrors(backendError);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Salad', 'Snack', 'Other'];
  const cuisines = ['Italian', 'Indian', 'Mexican', 'Chinese', 'American', 'Japanese', 'Greek', 'Other'];

  if (loading) {
    return (
      <div className="loading-container details-loading">
        <div className="loading-spinner"></div>
        <p>Loading recipe to edit...</p>
      </div>
    );
  }

  return (
    <div className="add-recipe-page edit-recipe-page fade-in">
      <Link to={`/recipes/${id}`} className="back-link">
        ← Back to Details
      </Link>

      <div className="form-header">
        <h1 className="form-title">
          Edit Your <span className="gradient-text">Recipe</span>
        </h1>
        <p className="form-subtitle">Modify ingredients, cooking steps, or general details below.</p>
      </div>

      {validationErrors.length > 0 && (
        <div className="error-summary-card glass fade-in">
          <h4>Please resolve the following errors:</h4>
          <ul>
            {validationErrors.map((err, idx) => <li key={idx}>{err}</li>)}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="recipe-form glass">
        {/* Basic Info Section */}
        <div className="form-section">
          <h3 className="form-section-title">General Information</h3>
          
          <div className="form-group">
            <label className="form-label" htmlFor="title">Recipe Title *</label>
            <input 
              type="text" 
              id="title" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Short Description *</label>
            <textarea 
              id="description" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              className="form-textarea"
              required
            />
          </div>

          <div className="form-grid-three">
            <div className="form-group">
              <label className="form-label" htmlFor="cookingTime">Cooking Time (minutes) *</label>
              <input 
                type="number" 
                id="cookingTime" 
                value={cookingTime} 
                onChange={(e) => setCookingTime(e.target.value)}
                className="form-input"
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="difficulty">Difficulty Level</label>
              <select 
                id="difficulty" 
                value={difficulty} 
                onChange={(e) => setDifficulty(e.target.value)}
                className="form-select"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="category">Category</label>
              <select 
                id="category" 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="form-select"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>

          <div className="form-grid-two">
            <div className="form-group">
              <label className="form-label" htmlFor="cuisine">Cuisine Type</label>
              <select 
                id="cuisine" 
                value={cuisine} 
                onChange={(e) => setCuisine(e.target.value)}
                className="form-select"
              >
                {cuisines.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="author">Author Name</label>
              <input 
                type="text" 
                id="author" 
                value={author} 
                onChange={(e) => setAuthor(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="image">Recipe Image URL</label>
            <input 
              type="url" 
              id="image" 
              value={image} 
              onChange={(e) => setImage(e.target.value)}
              className="form-input"
            />
          </div>
        </div>

        {/* Ingredients Array Section */}
        <div className="form-section">
          <div className="section-title-row">
            <h3 className="form-section-title">Ingredients</h3>
            <button type="button" onClick={addIngredientField} className="btn-secondary add-row-btn">
              + Add Ingredient
            </button>
          </div>
          <div className="array-inputs-container">
            {ingredients.map((ingredient, idx) => (
              <div key={idx} className="array-row fade-in">
                <span className="row-number">{idx + 1}</span>
                <input 
                  type="text" 
                  value={ingredient} 
                  onChange={(e) => handleIngredientChange(idx, e.target.value)}
                  className="form-input"
                  required
                />
                <button 
                  type="button" 
                  onClick={() => removeIngredientField(idx)} 
                  disabled={ingredients.length === 1}
                  className="remove-row-btn"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions Array Section */}
        <div className="form-section">
          <div className="section-title-row">
            <h3 className="form-section-title">Instructions</h3>
            <button type="button" onClick={addInstructionField} className="btn-secondary add-row-btn">
              + Add Step
            </button>
          </div>
          <div className="array-inputs-container">
            {instructions.map((instruction, idx) => (
              <div key={idx} className="array-row fade-in">
                <span className="row-number">{idx + 1}</span>
                <textarea 
                  value={instruction} 
                  onChange={(e) => handleInstructionChange(idx, e.target.value)}
                  className="form-textarea instruction-step-textarea"
                  required
                />
                <button 
                  type="button" 
                  onClick={() => removeInstructionField(idx)} 
                  disabled={instructions.length === 1}
                  className="remove-row-btn"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="form-footer-actions">
          <Link to={`/recipes/${id}`} className="btn-secondary cancel-btn">
            Cancel
          </Link>
          <button type="submit" disabled={submitting} className="gradient-btn submit-btn">
            {submitting ? 'Updating...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditRecipe;
