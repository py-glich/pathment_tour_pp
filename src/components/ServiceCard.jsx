import React from 'react';

const ServiceCard = ({ service }) => {
  const { icon, title, description } = service;

  return (
    <div className="service-card">
      <span className="service-icon">{icon}</span>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
    </div>
  );
};

export default ServiceCard;
