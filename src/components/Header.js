import React, { useState } from 'react';
import { searchMovies } from '../api/tmdb';
import '../styles.css';

const Header = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchTerm) {
      const results = await searchMovies(searchTerm);
      onSearch(results);
    }
  };

  return (
    <header className="header">
      <h1 className="logo">Nimz Cinema</h1>
      <form onSubmit={handleSearch} className="search-form-desktop">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </form>
      <button onClick={() => setMenuOpen(!menuOpen)} className="menu-button">
        ☰
      </button>
      {menuOpen && (
        <div className="mobile-menu">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </form>
        </div>
      )}
    </header>
  );
};

export default Header;