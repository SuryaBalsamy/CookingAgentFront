import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import './WorkspaceCard.css';

const WorkspaceCard = ({ onAnalyze, isLoading }) => {
  const [ingredients, setIngredients] = useState('');
  const [dish, setDish] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.max(120, textareaRef.current.scrollHeight)}px`;
    }
  }, [ingredients]);

  const handleAnalyze = () => {
    if (!ingredients.trim()) return;
    onAnalyze({ ingredients, dish });
  };

  return (
    <div className="workspace-card animate-slide-up">
      <div className="workspace-badge">
        <span>🤖 AI Kitchen Assistant</span>
      </div>

      <div className="workspace-section">
        <label className="workspace-label" htmlFor="ingredients">
          Available Ingredients
        </label>
        <textarea
          id="ingredients"
          ref={textareaRef}
          className="workspace-textarea"
          placeholder="Egg&#10;Bread&#10;Tomato&#10;Jam"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="workspace-divider" />

      <div className="workspace-section">
        <label className="workspace-label" htmlFor="dish">
          Desired Dish <span className="label-optional">(Optional)</span>
        </label>
        <input
          id="dish"
          type="text"
          className="workspace-input"
          placeholder="Chicken Biryani"
          value={dish}
          onChange={(e) => setDish(e.target.value)}
          disabled={isLoading}
        />
        <p className="workspace-helper">Leave empty if you only want recipe suggestions.</p>
      </div>

      <button 
        className={`workspace-analyze-btn ${isLoading ? 'loading' : ''}`}
        onClick={handleAnalyze}
        disabled={isLoading || !ingredients.trim()}
      >
        {isLoading ? (
          <>
            <Loader2 className="analyze-spinner" size={24} />
            Analyzing Ingredients...
          </>
        ) : (
          <>
            <Sparkles size={22} className="analyze-icon" />
            Analyze with AI
          </>
        )}
      </button>
    </div>
  );
};

export default WorkspaceCard;
