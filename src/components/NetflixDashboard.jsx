import React from 'react';

const MOVIE_DATABASE = {
  trending: [
    { title: 'Stranger Things', match: '98%', rating: 'TV-14', quality: '4K', year: 2025, img: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=350&auto=format&fit=crop' },
    { title: 'Wednesday', match: '95%', rating: 'TV-14', quality: 'HD', year: 2024, img: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=350&auto=format&fit=crop' },
    { title: 'Squid Game', match: '97%', rating: 'TV-MA', quality: '4K', year: 2024, img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=350&auto=format&fit=crop' },
    { title: 'The Crown', match: '91%', rating: 'TV-MA', quality: '4K', year: 2024, img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=350&auto=format&fit=crop' },
    { title: 'Black Mirror', match: '94%', rating: 'TV-MA', quality: 'UHD', year: 2025, img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=350&auto=format&fit=crop' }
  ],
  scifi: [
    { title: 'Love Death & Robots', match: '96%', rating: 'TV-MA', quality: '4K', year: 2024, img: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=350&auto=format&fit=crop' },
    { title: 'Altered Carbon', match: '92%', rating: 'TV-MA', quality: 'HD', year: 2023, img: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=350&auto=format&fit=crop' },
    { title: 'Sense8', match: '89%', rating: 'TV-MA', quality: 'HD', year: 2022, img: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=350&auto=format&fit=crop' },
    { title: 'Cyberpunk Edgerunners', match: '97%', rating: 'TV-MA', quality: 'UHD', year: 2023, img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=350&auto=format&fit=crop' },
    { title: 'Lost in Space', match: '88%', rating: 'PG-13', quality: 'HD', year: 2022, img: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=350&auto=format&fit=crop' }
  ],
  classics: [
    { title: 'The Irishman', match: '93%', rating: 'R', quality: '4K', year: 2021, img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=350&auto=format&fit=crop' },
    { title: 'Roma', match: '90%', rating: 'R', quality: '4K', year: 2020, img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=350&auto=format&fit=crop' },
    { title: 'Mank', match: '86%', rating: 'R', quality: 'HD', year: 2020, img: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=350&auto=format&fit=crop' },
    { title: 'Marriage Story', match: '92%', rating: 'R', quality: 'HD', year: 2021, img: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=350&auto=format&fit=crop' },
    { title: 'The Ballad of Buster Scruggs', match: '89%', rating: 'R', quality: '4K', year: 2021, img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=350&auto=format&fit=crop' }
  ]
};

function NetflixDashboard({ currentUser, onLogout }) {
  const getQualityText = (plan) => {
    switch (plan) {
      case 'Premium': return '4K Ultra HD + HDR';
      case 'Standard': return '1080p Full HD';
      default: return '720p HD';
    }
  };

  const renderMovieRow = (title, items) => {
    return (
      <div className="movie-row">
        <h3 className="movie-row-title">{title}</h3>
        <div className="movie-cards-container">
          {items.map((movie, idx) => (
            <div className="movie-card-item" key={idx}>
              <img className="movie-card-poster" src={movie.img} alt={movie.title} />
              <div className="movie-card-info">
                <h4 className="movie-card-title">{movie.title}</h4>
                <div className="movie-card-meta">
                  <span className="match-score">{movie.match} Match</span>
                  <span>{movie.year}</span>
                  <span style={{ 
                    border: '1px solid rgba(255,255,255,0.4)', 
                    padding: '0 0.2rem', 
                    fontSize: '0.65rem',
                    borderRadius: '2px'
                  }}>{movie.rating}</span>
                  <span style={{ fontWeight: 700 }}>{movie.quality}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="member-dashboard">
      {/* Welcome Banner */}
      <section className="dashboard-hero">
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome Back, {currentUser.name}!</h2>
          <p style={{ color: 'var(--color-netflix-lightgray)', fontSize: '1.1rem' }}>
            Account Email: <strong style={{ color: '#fff' }}>{currentUser.email}</strong>
          </p>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
            <span className="dash-user-badge">{currentUser.plan} Plan</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-netflix-lightgray)' }}>
              Streaming in {getQualityText(currentUser.plan)}
            </span>
          </div>
        </div>

        <button className="netflix-btn netflix-btn-secondary" onClick={onLogout} style={{ height: 'fit-content' }}>
          Sign Out of Account
        </button>
      </section>

      {/* Dynamic Recommendation Message */}
      <div style={{ padding: '0.25rem 0', borderLeft: '4px solid var(--color-netflix-red)', paddingLeft: '1rem' }}>
        <p style={{ fontSize: '1rem', color: '#e5e5e5' }}>
          Showing recommendations configured for <strong style={{ color: 'var(--color-netflix-red)' }}>{currentUser.plan}</strong> screen configurations. Enjoy your ad-free stream.
        </p>
      </div>

      {/* Movie rows */}
      {renderMovieRow('Trending Now', MOVIE_DATABASE.trending)}
      {renderMovieRow('Sci-Fi & Cyberpunk Favorites', MOVIE_DATABASE.scifi)}
      {renderMovieRow('Netflix Original Masterpieces', MOVIE_DATABASE.classics)}
    </div>
  );
}

export default NetflixDashboard;
