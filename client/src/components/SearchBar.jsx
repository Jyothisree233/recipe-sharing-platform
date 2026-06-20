import React, { useState } from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, initialFilters }) => {
  const [keyword, setKeyword] = useState(initialFilters.keyword || '');
  const [category, setCategory] = useState(initialFilters.category || '');
  const [cuisine, setCuisine] = useState(initialFilters.cuisine || '');
  const [difficulty, setDifficulty] = useState(initialFilters.difficulty || '');
  const [cookingTime, setCookingTime] = useState(initialFilters.cookingTime || '');
  const [sortBy, setSortBy] = useState(initialFilters.sortBy || 'newest');
  
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({
      keyword,
      category,
      cuisine,
      difficulty,
      cookingTime,
      sortBy
    });
  };

  const handleClear = () => {
    setKeyword('');
    setCategory('');
    setCuisine('');
    setDifficulty('');
    setCookingTime('');
    setSortBy('newest');
    onSearch({
      keyword: '',
      category: '',
      cuisine: '',
      difficulty: '',
      cookingTime: '',
      sortBy: 'newest'
    });
  };

  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Salad', 'Snack', 'Other'];
  const cuisines = ['Italian', 'Indian', 'Mexican', 'Chinese', 'American', 'Japanese', 'Greek', 'Other'];

  return (
    <form className="search-filter-form glass fade-in" onSubmit={handleSubmit}>
      <div className="search-main-row">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input 
            type="text" 
            placeholder="Search recipes, ingredients..." 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="search-input"
          />
        </div>
        <button type="submit" className="gradient-btn search-submit-btn">
          Search
        </button>
        <button 
          type="button" 
          className={`btn-secondary advanced-toggle-btn ${showAdvanced ? 'active' : ''}`}
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <span>Filters</span>
          <span className="toggle-arrow">{showAdvanced ? '▲' : '▼'}</span>
        </button>
      </div>

      {showAdvanced && (
        <div className="advanced-filters-section fade-in">
          <div className="filters-grid">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="form-select"
              >
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Cuisine</label>
              <select 
                value={cuisine} 
                onChange={(e) => setCuisine(e.target.value)}
                className="form-select"
              >
                <option value="">All Cuisines</option>
                {cuisines.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select 
                value={difficulty} 
                onChange={(e) => setDifficulty(e.target.value)}
                className="form-select"
              >
                <option value="">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Max Cooking Time (mins)</label>
              <input 
                type="number" 
                placeholder="e.g. 30" 
                value={cookingTime} 
                onChange={(e) => setCookingTime(e.target.value)}
                className="form-input"
                min="1"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Sort By</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="form-select"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="cookingTime_asc">Cooking Time (Low to High)</option>
                <option value="cookingTime_desc">Cooking Time (High to Low)</option>
                <option value="title_asc">Name (A-Z)</option>
                <option value="title_desc">Name (Z-A)</option>
              </select>
            </div>
          </div>

          <div className="filters-actions">
            <button type="button" onClick={handleClear} className="btn-secondary clear-btn">
              Clear Filters
            </button>
            <button type="submit" className="gradient-btn apply-btn">
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </form>
  );
};

export default SearchBar;
