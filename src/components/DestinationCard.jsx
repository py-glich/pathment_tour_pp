import React from 'react';

const DestinationCard = ({ destination, onExploreClick }) => {
  const { title, location, image, price, rating, duration, category } = destination;

  return (
    <div className="destination-card">
      <div className="dest-img-container">
        <img src={image} alt={title} className="dest-img" loading="lazy" />
        <span className="dest-tag">{category}</span>
      </div>
      <div className="dest-content">
        <div className="dest-header">
          <h3 className="dest-title">{title}</h3>
          <span className="dest-rating">⭐ {rating}</span>
        </div>
        <div className="dest-location">
          📍 {location}
        </div>
        <div className="dest-footer">
          <div className="dest-price">
            ${price}<span>/ person</span>
          </div>
          <div className="dest-duration">
            ⏱️ {duration}
          </div>
        </div>
        <button 
          style={{ width: '100%', marginTop: '1.25rem' }} 
          className="btn btn-outline"
          onClick={() => onExploreClick(destination)}
        >
          Explore More
        </button>
      </div>
    </div>
  );
};

export default DestinationCard;
