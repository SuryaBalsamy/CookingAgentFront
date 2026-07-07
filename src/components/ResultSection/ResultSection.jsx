import React, { useState, useEffect } from 'react';
import { ChefHat, CheckCircle2, AlertTriangle, UtensilsCrossed, Clock, ChevronRight } from 'lucide-react';
import './ResultSection.css';

const ResultSection = ({ recipes }) => {
  if (!recipes || recipes.length === 0) return null;

  const [activeRecipeId, setActiveRecipeId] = useState(recipes[0].id);
  const [isFading, setIsFading] = useState(false);
  const activeRecipe = recipes.find(r => r.id === activeRecipeId) || recipes[0];

  const handleRecipeClick = (id) => {
    if (id === activeRecipeId) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveRecipeId(id);
      setIsFading(false);
    }, 200);
  };

  return (
    <div className="result-section">
      <div className="result-grid">
        
        {/* Card 1: Possible Recipes */}
        <div className="result-card result-card-recipes stagger-1">
          <div className="result-card-header">
            <UtensilsCrossed className="result-card-icon" />
            <h3>Possible Recipes</h3>
          </div>
          <div className="recipe-cards-list">
            {recipes.map((recipe) => (
              <div 
                key={recipe.id} 
                className={`interactive-recipe-card ${recipe.id === activeRecipeId ? 'active' : ''}`}
                onClick={() => handleRecipeClick(recipe.id)}
              >
                <div className="recipe-card-thumbnail">{recipe.thumbnail || "🍽️"}</div>
                <div className="recipe-card-content">
                  <h4>{recipe.name}</h4>
                  <p>{recipe.description}</p>
                  <span className="recipe-card-time">{recipe.time}</span>
                </div>
                <ChevronRight size={18} className="recipe-card-arrow" />
              </div>
            ))}
          </div>
        </div>

        {/* Card 2: Ingredient Analysis */}
        <div className="result-card result-card-ingredients stagger-2">
          <div className="result-card-header">
            <ChefHat className="result-card-icon" />
            <h3>Ingredient Analysis</h3>
          </div>
          
          <div className={`ingredients-analysis-container ${isFading ? 'fade-out' : 'fade-in'}`}>
            <div className="ingredients-list available-list">
              <h4 className="list-title">✅ Available</h4>
              <ul>
                {activeRecipe.ingredients.available.map((item, idx) => (
                  <li key={idx} className="ingredient-item available">
                    <CheckCircle2 size={16} className="status-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="ingredients-divider" />
            
            <div className="ingredients-list missing-list">
              <h4 className="list-title">❌ Need to Buy</h4>
              <ul>
                {activeRecipe.ingredients.needToBuy.map((item, idx) => (
                  <li key={idx} className="ingredient-item missing">
                    <AlertTriangle size={16} className="status-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Card 3: Cooking Steps */}
        <div className="result-card result-card-steps stagger-3">
          <div className="result-card-header">
            <Clock className="result-card-icon" />
            <h3>Cooking Steps: {activeRecipe.name}</h3>
          </div>
          
          <div className={`steps-timeline ${isFading ? 'fade-out' : 'fade-in'}`}>
            {activeRecipe.steps.map((step, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-marker">
                  <span className="timeline-number">{idx + 1}</span>
                  {idx !== activeRecipe.steps.length - 1 && <div className="timeline-line" />}
                </div>
                <div className="timeline-content">
                  <p>{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResultSection;
