import React, { useState } from 'react';
import './SearchForm.css';
const SearchForm = ({onSearch}) => {
  // Внутрішній стан форми
  const [query, setQuery] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    // Логіка передачі query до App.jsx (детально в Уроці 25)
    console.log("Пошуковий запит:", query);
    if (onSearch&&query) {
      onSearch(query);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        placeholder="Наприклад: pasta, chicken, beef..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      <button type="submit" className="search-button">
        Знайти Рецепти
      </button>
    </form>
  );
};
export default SearchForm;

