import React from 'react';

const Hero = ({ filters, onFilterChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  const handleReset = (e) => {
    e.preventDefault();
    onFilterChange('search', '');
    onFilterChange('category', '');
    onFilterChange('price', '');
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-subtitle">Explore the World</p>
        <h1 className="hero-title">Find Your Next Dream Destination</h1>
        <p className="hero-description">
          Discover unique travel packages, luxury accommodations, and local experiences around the globe.
        </p>

        <form className="search-container" onSubmit={(e) => e.preventDefault()}>
          <div className="search-field">
            <label htmlFor="search">Destination</label>
            <input
              type="text"
              id="search"
              name="search"
              value={filters.search}
              onChange={handleChange}
              placeholder="Where to go?"
            />
          </div>

          <div className="search-field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={filters.category}
              onChange={handleChange}
            >
              <option value="">All Categories</option>
              <option value="Beaches">Beaches</option>
              <option value="Culture">Culture</option>
              <option value="Mountains">Mountains</option>
              <option value="Adventure">Adventure</option>
            </select>
          </div>

          <div className="search-field">
            <label htmlFor="price">Max Budget</label>
            <select
              id="price"
              name="price"
              value={filters.price}
              onChange={handleChange}
            >
              <option value="">No Limit</option>
              <option value="1300">Under $1,300</option>
              <option value="1600">Under $1,600</option>
              <option value="2000">Under $2,000</option>
              <option value="2500">Under $2,500</option>
            </select>
          </div>

          <div className="search-field">
            <button className="btn btn-primary search-btn" onClick={handleReset}>
              Reset Filters
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Hero;
