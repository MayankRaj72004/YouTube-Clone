import React from 'react';
import './Shimmer.css';

const Shimmer = () => {
  return (
    <div className="shimmer">
      {Array(20)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="shimmer-card"></div>
        ))}
    </div>
  );
};

export default Shimmer;
