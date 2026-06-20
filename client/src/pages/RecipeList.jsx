import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import './RecipeList.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const RecipeList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 9, pages: 1 });

  // Read URL query parameters
  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const cuisine = searchParams.get('cuisine') || '';
  const difficulty = searchParams.get('difficulty') || '';
  const cookingTime = searchParams.get('cookingTime') || '';
  const sortBy = searchParams.get('sortBy') || 'newest';
  const page = parseInt(searchParams.get('page') || '1', 10);

  const currentFilters = { keyword, category, cuisine, difficulty, cookingTime, sortBy };

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        // Build query string
        const params = new URLSearchParams();
        if (keyword) params.append('keyword', keyword);
        if (category) params.append('category', category);
        if (cuisine) params.append('cuisine', cuisine);
        if (difficulty) params.append('difficulty', difficulty);
        if (cookingTime) params.append('cookingTime', cookingTime);
        if (sortBy) params.append('sortBy', sortBy);
        params.append('page', page.toString());
        params.append('limit', '9'); // 9 recipes per page is perfect for 3x3 grid

        const response = await axios.get(`${API_BASE_URL}/recipes?${params.toString()}`);
        if (response.data?.success) {
          setRecipes(response.data.data);
          setPagination(response.data.pagination);
          setError(null);
        }
      } catch (err) {
        console.error('Error fetching recipes:', err);
        setError('Failed to fetch recipes. Make sure the API server is online.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [searchParams, page]);

  const handleSearchSubmit = (newFilters) => {
    const params = new URLSearchParams();
    Object.keys(newFilters).forEach(key => {
      if (newFilters[key]) {
        params.append(key, newFilters[key]);
      }
    });
    params.append('page', '1'); // Reset to page 1 on new search
    setSearchParams(params);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.pages) return;
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    setSearchParams(params);
  };

  const removeFilter = (key) => {
    const params = new URLSearchParams(searchParams);
    params.delete(key);
    params.set('page', '1');
    setSearchParams(params);
  };

  const getActiveFiltersCount = () => {
    return Object.keys(currentFilters).filter(k => k !== 'sortBy' && currentFilters[k]).length;
  };

  return (
    <div className="recipe-list-page fade-in">
      <div className="list-header">
        <h1 className="list-title">
          Explore <span className="gradient-text">Recipes</span>
        </h1>
        <p className="list-subtitle">Find culinary recipes, filter by difficulty, cuisine, cooking time and more.</p>
      </div>

      <SearchBar onSearch={handleSearchSubmit} initialFilters={currentFilters} />

      {/* Active Filter Tags */}
      {getActiveFiltersCount() > 0 && (
        <div className="active-filters">
          <span className="filters-label">Active Filters:</span>
          <div className="filter-tags">
            {keyword && (
              <span className="filter-tag">
                Keyword: "{keyword}"
                <button onClick={() => removeFilter('keyword')} className="remove-tag-btn">×</button>
              </span>
            )}
            {category && (
              <span className="filter-tag">
                Category: {category}
                <button onClick={() => removeFilter('category')} className="remove-tag-btn">×</button>
              </span>
            )}
            {cuisine && (
              <span className="filter-tag">
                Cuisine: {cuisine}
                <button onClick={() => removeFilter('cuisine')} className="remove-tag-btn">×</button>
              </span>
            )}
            {difficulty && (
              <span className="filter-tag">
                Difficulty: {difficulty}
                <button onClick={() => removeFilter('difficulty')} className="remove-tag-btn">×</button>
              </span>
            )}
            {cookingTime && (
              <span className="filter-tag">
                Max Time: {cookingTime}m
                <button onClick={() => removeFilter('cookingTime')} className="remove-tag-btn">×</button>
              </span>
            )}
            <button 
              onClick={() => setSearchParams({ page: '1' })} 
              className="clear-all-tags-btn"
            >
              Clear All
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Gathering fresh ingredients...</p>
        </div>
      ) : error ? (
        <div className="error-card glass">
          <span className="error-icon">⚠️</span>
          <p>{error}</p>
        </div>
      ) : recipes.length === 0 ? (
        <div className="empty-state glass">
          <span className="empty-icon">🍳</span>
          <h3>No Recipes Found</h3>
          <p>We couldn't find any recipes matching your filters. Try adjusting your keyword or clearing filters.</p>
          <button onClick={() => setSearchParams({ page: '1' })} className="gradient-btn mt-4">
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="recipes-list-grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>

          {/* Pagination Controls */}
          {pagination.pages > 1 && (
            <div className="pagination">
              <button 
                onClick={() => handlePageChange(page - 1)} 
                disabled={page === 1}
                className="pagination-btn prev-btn"
              >
                ← Prev
              </button>
              
              <div className="pagination-pages">
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => handlePageChange(p)}
                    className={`pagination-page-btn ${page === p ? 'active' : ''}`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <button 
                onClick={() => handlePageChange(page + 1)} 
                disabled={page === pagination.pages}
                className="pagination-btn next-btn"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RecipeList;
