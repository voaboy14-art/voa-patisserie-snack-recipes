import React from 'react';

export function RecipeCard({ recipe, onViewRecipe }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-slate-100">
      <div className="p-6 flex flex-col h-full">
        <h3 className="text-2xl font-bold text-slate-900 mb-3 brand-title">{recipe.name}</h3>
        
        <div className="mb-6 flex-1">
          <p className="text-sm text-slate-600 font-semibold mb-3">INGREDIENTS ({recipe.ingredients.length})</p>
          <ul className="space-y-1">
            {recipe.ingredients.slice(0, 3).map((ingredient, index) => (
              <li key={index} className="text-sm text-slate-700 flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <span className="line-clamp-1">{ingredient}</span>
              </li>
            ))}
            {recipe.ingredients.length > 3 && (
              <li className="text-sm text-slate-500 italic">
                +{recipe.ingredients.length - 3} more ingredients
              </li>
            )}
          </ul>
        </div>

        <button
          onClick={() => onViewRecipe(recipe)}
          className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200"
        >
          View Recipe
        </button>
      </div>
    </div>
  );
}