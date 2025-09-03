import React, { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import './styles.css';

function App() {
  const [searchResults, setSearchResults] = useState(null);

  const handleSearch = (results) => {
    setSearchResults(results);
  };

  return (
    <div className="app">
      <Header onSearch={handleSearch} />
      <Home searchResults={searchResults} />
    </div>
  );
}

export default App;