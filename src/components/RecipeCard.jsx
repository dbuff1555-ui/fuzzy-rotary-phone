import React from 'react';
import './RecipeCard.css';

const RecipeCard = ({ meal }) => {
    
 const { strMeal, strMealThumb } = meal;

return (
    <div className="recipe-card">
        <img
        src={strMealThumb}
        alt={strMeal}
        className="recipe-image"
        />
        <div className="recipe-info">
            <h3>{strMeal}</h3>
            <button>Check</button>
        </div>
    </div>
)
}
export default RecipeCard;