import React from 'react';
import './RecipeDetailsModal.css';
const RecipeDetailsModal = () => {

    const getIngredients = (meal) => {
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];

            if (ingredient && ingredient.trim()) {
                ingredients.push(
                    `${measure ? measure.trim() : ''} ${ingredient.trim()}()
                );
            } else {
                break;
            }
        
        }
        return ingredients;
    };

    return (
    <div className="modal-backdrop" onClick={onClose}>
            
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
                &times;
            </button>

            {
                isLoading ? (
                <div className='modal-loading'>
                    <div className='spinner'></div>
                    <p>Loading...</p>
                </div>
                ) : meal ? (
                <>
                    <div className="modal-hero">

                    </div>

                    <div className="modal-body">

                    </div>

                    <div className="modal-column">
                       <h3>Ingredients</h3>
                       <p classNmae='instructions-text'>{meal.strInstructions}</p>

                    </div>

                </>


                ) : (
                    <div>
                    <p>No details available.</p>
                    </div>
                )
            }
        </div>

    </div>
  )
};
