
import React, { useState } from 'react';
import { Recipe, MasterShopItem } from '../types';

interface RecipeDetailViewProps {
  recipe: Recipe;
  onBack: () => void;
  onToggleFavorite: () => void;
}

const PRICE_DATABASE_SMALL: { [key: string]: { Mercadona: number; Carrefour: number; Lidl: number } } = {
  'leche': { Mercadona: 0.95, Carrefour: 1.05, Lidl: 0.92 },
  'huevos': { Mercadona: 2.45, Carrefour: 2.60, Lidl: 2.35 },
  'pan': { Mercadona: 0.85, Carrefour: 0.90, Lidl: 0.75 },
  'default': { Mercadona: 2.50, Carrefour: 2.75, Lidl: 2.40 }
};

const RecipeDetailView: React.FC<RecipeDetailViewProps> = ({ recipe, onBack, onToggleFavorite }) => {
  const [addedToList, setAddedToList] = useState(false);

  const addAllToList = () => {
    const currentList: MasterShopItem[] = JSON.parse(localStorage.getItem('shopping_list') || '[]');
    
    const newItems = recipe.ingredients.map(ing => {
      const key = Object.keys(PRICE_DATABASE_SMALL).find(k => ing.name.toLowerCase().includes(k)) || 'default';
      const prices = PRICE_DATABASE_SMALL[key];
      
      return {
        id: Math.random().toString(36).substr(2, 9),
        name: ing.name,
        quantity: ing.amount,
        completed: false,
        prices
      };
    });

    localStorage.setItem('shopping_list', JSON.stringify([...newItems, ...currentList]));
    setAddedToList(true);
    setTimeout(() => setAddedToList(false), 3000);
  };

  return (
    <div className="flex flex-col pb-10 -mt-2">
      <div className="relative h-80 -mx-6 mb-6">
        <img src={recipe.image} className="w-full h-full object-cover" alt={recipe.name} />
        <div className="absolute top-12 left-6 right-6 flex justify-between">
          <button onClick={onBack} className="size-10 bg-white/30 backdrop-blur-xl rounded-full flex items-center justify-center text-white border border-white/20 active:scale-90 transition-transform shadow-lg">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button 
            onClick={onToggleFavorite}
            className={`size-10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 active:scale-90 transition-all shadow-lg ${recipe.isFavorite ? 'bg-primary/80 text-background-dark' : 'bg-white/30 text-white'}`}
          >
            <span className={`material-symbols-outlined ${recipe.isFavorite ? 'fill-1' : ''}`} style={{ fontVariationSettings: recipe.isFavorite ? "'FILL' 1" : "" }}>
              {recipe.isFavorite ? 'favorite' : 'favorite'}
            </span>
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background-light/50 dark:from-background-dark/50 to-transparent"></div>
      </div>

      <div className="px-1">
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-2">
            {recipe.tags.map((tag: string) => (
              <span key={tag} className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-black rounded-full uppercase border border-primary/10 shadow-sm">
                {tag}
              </span>
            ))}
          </div>
          <button 
            onClick={onToggleFavorite}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold transition-all shadow-md ${recipe.isFavorite ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-white/40 dark:bg-slate-800/40 text-slate-500 border border-white/20'}`}
          >
            <span className={`material-symbols-outlined text-sm ${recipe.isFavorite ? 'fill-1' : ''}`} style={{ fontVariationSettings: recipe.isFavorite ? "'FILL' 1" : "" }}>
              {recipe.isFavorite ? 'favorite' : 'favorite_border'}
            </span>
            {recipe.isFavorite ? 'Guardada' : 'Guardar Receta'}
          </button>
        </div>
        
        <h1 className="text-3xl font-extrabold tracking-tight mb-2 leading-tight drop-shadow-sm">{recipe.name}</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed font-medium">{recipe.description}</p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-md p-4 rounded-3xl text-center border border-white/20 shadow-xl">
            <span className="material-symbols-outlined text-secondary block mb-1">schedule</span>
            <span className="text-sm font-bold block">{recipe.time}</span>
            <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Tiempo</span>
          </div>
          <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-md p-4 rounded-3xl text-center border border-white/20 shadow-xl">
            <span className="material-symbols-outlined text-primary block mb-1">bar_chart</span>
            <span className="text-sm font-bold block">{recipe.difficulty}</span>
            <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Nivel</span>
          </div>
          <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-md p-4 rounded-3xl text-center border border-white/20 shadow-xl">
            <span className="material-symbols-outlined text-orange-400 block mb-1">local_fire_department</span>
            <span className="text-sm font-bold block">{recipe.nutritionalInfo?.kcal || 350}</span>
            <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">kcal</span>
          </div>
        </div>

        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-black tracking-tight">Ingredientes</h2>
            <button 
              onClick={addAllToList}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg ${addedToList ? 'bg-primary text-background-dark' : 'bg-secondary text-white'}`}
            >
              <span className="material-symbols-outlined text-sm font-black">{addedToList ? 'done_all' : 'shopping_cart'}</span>
              {addedToList ? '¡Añadidos!' : 'Añadir todo a la lista'}
            </button>
          </div>
          <div className="space-y-3">
            {recipe.ingredients.length > 0 ? recipe.ingredients.map((ing, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-2xl border border-white/20 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className={`size-5 rounded-lg border-2 flex items-center justify-center ${ing.used ? 'bg-primary border-primary' : 'border-slate-300 dark:border-slate-600'}`}>
                    {ing.used && <span className="material-symbols-outlined text-[10px] text-background-dark font-bold">check</span>}
                  </div>
                  <span className={`text-sm font-bold ${ing.used ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-white'}`}>{ing.name}</span>
                </div>
                <span className="text-xs font-black text-slate-400">{ing.amount}</span>
              </div>
            )) : <p className="text-slate-400 italic">No hay detalles de ingredientes disponibles.</p>}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-black tracking-tight mb-4">Preparación</h2>
          <div className="space-y-6">
            {recipe.steps.length > 0 ? recipe.steps.map((step: string, i: number) => (
              <div key={i} className="flex gap-4">
                <div className="shrink-0 size-8 bg-primary text-background-dark rounded-2xl flex items-center justify-center font-black text-sm shadow-lg">
                  {i + 1}
                </div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                  {step}
                </p>
              </div>
            )) : <p className="text-slate-400 italic">Pasos no disponibles para esta receta.</p>}
          </div>
        </section>
        
        <button className="w-full h-16 bg-primary text-background-dark rounded-[2rem] font-black text-lg shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-all mb-10">
          <span className="material-symbols-outlined text-2xl font-black">restaurant</span> ¡Empezar a cocinar!
        </button>
      </div>
    </div>
  );
};

export default RecipeDetailView;
