import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import './App.css'; 
import RecipeList from './components/RecipeList';
import SearchForm from './components/SearchForm';


const API_URL_SEARCH = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';


function App() {

  // 1. Створення Стану
  const [searchTerm, setSearchTerm] = useState('') // Початковий запит
  const [recipes, setRecipes] = useState([])
  const [IsLoading, setIsLoading] = useState(false)

  const [selectedRecipeId, setSelectedRecipeId] = useState(null);
  
  const [details, setDetails] = useState(null);

  const [IsDetailsLoading, setIsDetailsLoading] = useState(null);

  const fetchRecipes = async (query) => {
  // 1. Встановлюємо стан завантаження
    setIsLoading(true); // (Буде додано пізніше)
  try {
    // 2. Вбудовуємо запит користувача в URL
    const response = await fetch(API_URL_SEARCH + query);
    // 3. Обробка помилок (якщо сервер недоступний)
    if (!response.ok) {
      throw new Error('Помилка мережі або API не відповідає.');
    }
    // 4. Очікуємо перетворення відповіді на JSON
    const data = await response.json();   
    // 5. Збереження результату у стані
    setRecipes(data.meals || []); // (Буде додано пізніше)
  } catch (error) {
    console.error("Помилка під час запиту:", error);
    // Обробка помилки в UI
  } 
  
  finally { setIsLoading(false); } // (Буде додано пізніше)
};

const fetchRecipesDetails = async (id) => {
  setIsDetailsLoading(true)

    setDetails(null)
  
    try {
      const response = await fetch(API_URL_SEARCH + id);
      const data = await response.json();
      setDetails(data.meals ? data.meals[0] : null);
    }
    catch (error) {
      console.log(error)

    }
    finally {
      setIsDetailsLoading(false)
    }


  }

// Викликаємо функцію fetchRecipes при першому завантаженні (монтажі)
useEffect(() => {
  // Наша перша тестова функція для перевірки
  fetchRecipes(searchTerm); 
  
  // Порожній масив залежностей: 
  // Запуститься ОДИН раз після першого рендерингу.
}, [searchTerm]); 
  const handleSearch = (query) => {
    setSearchTerm(query);
  }
  return (
    <>
      <Header />
      <main className="container">
        <SearchForm onSearch={handleSearch} />
        
        <RecipeList recipes={recipes} IsLoading={IsLoading} searchTerm={searchTerm} />

      </main>
    </>
  );
}

export default App
