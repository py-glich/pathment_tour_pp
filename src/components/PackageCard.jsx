import React from 'react';

const PackageCard = ({ pkg, onBookClick }) => {
  const { title, location, image, price, rating, duration, description, features } = pkg;

  return (
    <div className="package-card">
      <div className="package-img-container">
        <img src={image} alt={title} className="package-img" loading="lazy" />
        <span className="package-rating">★ {rating}</span>
        <span className="package-duration">{duration}</span>
      </div>
      <div className="package-content">
        <span className="package-location">{location}</span>
        <h3 className="package-title">{title}</h3>
        <p className="package-description">{description}</p>
        <div className="package-features">
          {features.map((feature, idx) => (
            <span key={idx} className="feature-tag">
              ✓ {feature}
            </span>
          ))}
        </div>
        <div className="package-footer">
          <div className="package-price">
            ${price}<span>/ traveler</span>
          </div>
          <button className="btn btn-primary" onClick={() => onBookClick(pkg)}>
            Book Package
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;
