// src/components/GradeCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function GradeCard({ title, gradeId, icon, description }) {
  return (
    <div className="grade-card">
      <span className="card-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link to={`/quiz/${gradeId}`} className="button-link-small">
        Bắt đầu Học & Quiz
      </Link>
    </div>
  );
}

export default GradeCard;