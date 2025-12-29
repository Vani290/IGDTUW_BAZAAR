// src/components/CreatorsPage.jsx

import React from 'react';

function CreatorsPage() {
  const creators = [
    {
      id: 1,
      name: 'Your Name',
      role: 'Founder & Full-Stack Developer',
      bio: 'A student developer passionate about creating solutions for the campus community.',
      image: 'https://via.placeholder.com/150?text=Creator+1',
    },
    // You can add more creators here
  ];

  return (
    <main>
      <div className="container creators-page-container">
        <h1 className="page-title">Meet The Creators</h1>
        <div className="creators-grid">
          {creators.map(creator => (
            <div key={creator.id} className="creator-card">
              <img src={creator.image} alt={creator.name} className="creator-image" />
              <h2 className="creator-name">{creator.name}</h2>
              <p className="creator-role">{creator.role}</p>
              <p className="creator-bio">{creator.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default CreatorsPage;