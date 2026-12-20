import React from 'react';
import RecipeCard from './RecipeCard';
import './RecipeList.css';

const RecipeList = ({ recipes, IsLoading, searchTerm }) => {
    if (!recipes || recipes.length === 0) {
    <p>Рецептів не знайдено. Спробуйте інший запит.</p>;
  }
     if (recipes.length === 0) {
      return <p>Couldn't find anything, sowwy :(</p>
  }


     if (IsLoading) {
      return <p className='loading-message'>Finding food...</p>
  }

  return (
   <div>
     <p>
      Found this much recipes {recipes.length} results {searchTerm}
     </p>


    <div className="results-grid">
      {recipes.map((meal) => (
        <RecipeCard 
          key={meal.idMeal} 
          meal={meal} 
        />
      ))}
    </div>

  </div>
  );
};

export default RecipeList;