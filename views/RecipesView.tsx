
import React, { useState, useMemo } from 'react';
import { CATEGORIES, APPLIANCES, MEAL_TIMES } from '../mockData';
import { Recipe } from '../types';

interface RecipesViewProps {
  recipes: Recipe[];
  onRecipeClick: (recipe: Recipe) => void;
}

const RecipesView: React.FC<RecipesViewProps> = ({ recipes, onRecipeClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todo');
  const [activeAppliance, setActiveAppliance] = useState<string | null>(null);
  const [activeMealTime, setActiveMealTime] = useState<string | null>(null);
  const [activeDifficulty, setActiveDifficulty] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           recipe.ingredients.some(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === 'Todo' || recipe.category === activeCategory;
      const matchesAppliance = !activeAppliance || recipe.appliances?.includes(activeAppliance);
      const matchesMealTime = !activeMealTime || recipe.mealTime === activeMealTime;
      const matchesDifficulty = !activeDifficulty || recipe.difficulty === activeDifficulty;

      return matchesSearch && matchesCategory && matchesAppliance && matchesMealTime && matchesDifficulty;
    });
  }, [recipes, searchQuery, activeCategory, activeAppliance, activeMealTime, activeDifficulty]);

  const resetFilters = () => {
    setActiveCategory('Todo');
    setActiveAppliance(null);
    setActiveMealTime(null);
    setActiveDifficulty(null);
    setSearchQuery('');
  };

  const getApplianceIcon = (app: string) => {
    switch(app.toLowerCase()) {
      case 'airfryer': return 'airfryer';
      case 'horno': return 'oven_gen';
      case 'thermomix': return 'blender';
      case 'sartén': return 'cooking';
      case 'olla': return 'soup_kitchen';
      default: return 'kitchen';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Search & Filter Header */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nombre o ingrediente..."
            className="w-full bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary shadow-sm"
          />
        </div>
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className={`size-14 rounded-2xl flex items-center justify-center backdrop-blur-md transition-all ${showFilters ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' : 'bg-white/40 dark:bg-slate-800/40 border border-white/20 text-slate-500'}`}
        >
          <span className="material-symbols-outlined">tune</span>
        </button>
      </div>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-xl space-y-6 animate-in slide-in-from-top-4 duration-300">
          <div className="flex justify-between items-center">
            <h4 className="font-black text-xs uppercase tracking-widest text-slate-400">Filtros Avanzados</h4>
            <button onClick={resetFilters} className="text-[10px] font-black uppercase text-primary">Limpiar todo</button>
          </div>

          <div className="space-y-4">
            {/* Appliances */}
            <div>
              <p className="text-[10px] font-black uppercase text-slate-500 mb-3 ml-1">Electrodoméstico</p>
              <div className="flex flex-wrap gap-2">
                {APPLIANCES.map(app => (
                  <button
                    key={app}
                    onClick={() => setActiveAppliance(activeAppliance === app ? null : app)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                      activeAppliance === app ? 'bg-primary border-primary text-background-dark shadow-md' : 'bg-white/40 dark:bg-slate-900/40 border-white/20 text-slate-500'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">{getApplianceIcon(app)}</span>
                    {app}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Meal Time */}
              <div>
                <p className="text-[10px] font-black uppercase text-slate-500 mb-3 ml-1">Momento</p>
                <div className="flex flex-col gap-2">
                  {MEAL_TIMES.map(time => (
                    <button
                      key={time}
                      onClick={() => setActiveMealTime(activeMealTime === time ? null : time)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold text-left transition-all border ${
                        activeMealTime === time ? 'bg-secondary border-secondary text-white shadow-md' : 'bg-white/40 dark:bg-slate-900/40 border-white/20 text-slate-500'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div>
                <p className="text-[10px] font-black uppercase text-slate-500 mb-3 ml-1">Dificultad</p>
                <div className="flex flex-col gap-2">
                  {['Fácil', 'Medio', 'Difícil'].map(diff => (
                    <button
                      key={diff}
                      onClick={() => setActiveDifficulty(activeDifficulty === diff ? null : diff)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold text-left transition-all border ${
                        activeDifficulty === diff ? 'bg-slate-800 dark:bg-white border-slate-800 dark:border-white text-white dark:text-slate-800 shadow-md' : 'bg-white/40 dark:bg-slate-900/40 border-white/20 text-slate-500'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Categories Scroller */}
      {!showFilters && recipes.length > 0 && (
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2">
          {CATEGORIES.map((cat: string) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeCategory === cat 
                  ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' 
                  : 'bg-white/40 dark:bg-slate-800/40 text-slate-500 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 pb-10">
        {filteredRecipes.length > 0 ? filteredRecipes.map((recipe: Recipe) => (
          <div key={recipe.id} 
               onClick={() => onRecipeClick(recipe)}
               className="group bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-[2.5rem] overflow-hidden shadow-xl border border-white/20 cursor-pointer active:scale-[0.99] transition-all">
            <div className="relative h-56">
              <img src={recipe.image} className="w-full h-full object-cover" alt={recipe.name} />
              <button className={`absolute top-5 right-5 size-10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 transition-colors ${recipe.isFavorite ? 'bg-primary text-background-dark' : 'bg-white/20 text-white'}`}>
                <span className={`material-symbols-outlined ${recipe.isFavorite ? 'fill-1' : ''}`} style={{ fontVariationSettings: recipe.isFavorite ? "'FILL' 1" : "" }}>favorite</span>
              </button>
              
              <div className="absolute top-5 left-5 flex flex-col gap-2">
                {recipe.appliances?.map(app => (
                  <span key={app} className="size-8 bg-black/40 backdrop-blur-md rounded-xl flex items-center justify-center text-white border border-white/10">
                    <span className="material-symbols-outlined text-sm">{getApplianceIcon(app)}</span>
                  </span>
                ))}
              </div>

              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-black text-background-dark flex items-center gap-1 shadow-sm">
                  <span className="material-symbols-outlined text-sm">schedule</span> {recipe.time}
                </span>
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-black text-background-dark flex items-center gap-1 shadow-sm">
                  <span className="material-symbols-outlined text-sm">restaurant_menu</span> {recipe.mealTime || 'Cualquiera'}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">{recipe.name}</h3>
                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border uppercase ${
                  recipe.difficulty === 'Fácil' ? 'bg-primary/10 text-primary border-primary/20' :
                  recipe.difficulty === 'Medio' ? 'bg-warning/10 text-warning border-warning/20' :
                  'bg-danger/10 text-danger border-danger/20'
                }`}>
                  {recipe.difficulty}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                {recipe.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${recipe.id+i}/100`} className="size-6 rounded-full border-2 border-white dark:border-slate-800" alt="user" />
                  ))}
                  <span className="text-[10px] text-slate-400 ml-4 font-bold">+12 cocineros</span>
                </div>
                <button className="text-primary font-black text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Ver Receta <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        )) : (
          <div className="flex flex-col items-center justify-center py-20 text-center px-10 bg-white/20 backdrop-blur-md rounded-[2.5rem] border border-white/20">
            <span className="material-symbols-outlined text-6xl text-white/50 mb-4">search_off</span>
            <h3 className="text-xl font-bold text-white mb-2">No hay resultados</h3>
            <p className="text-sm text-white/70">Prueba ajustando los filtros o buscando otro ingrediente.</p>
            <button onClick={resetFilters} className="mt-6 text-primary font-black uppercase text-xs tracking-widest bg-white rounded-full px-6 py-3 shadow-lg">Limpiar Filtros</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipesView;
