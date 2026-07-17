import React from 'react';

const TestimonialCard = ({ testimonial }) => {
  const { name, role, avatar, rating, text } = testimonial;

  return (
    <div className="testimonial-card">
      <div className="test-stars">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} style={{ color: index < rating ? 'var(--accent)' : 'var(--border)' }}>
            ★
          </span>
        ))}
      </div>
      <p className="test-text">"{text}"</p>
      <div className="test-user">
        <div className="test-avatar">{avatar}</div>
        <div>
          <h4 className="test-name">{name}</h4>
          <span className="test-role">{role}</span>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
