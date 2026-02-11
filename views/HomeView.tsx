
import React from 'react';
import { Screen, Recipe, WeeklyPlan, MealPlanEntry } from '../types';

interface HomeViewProps {
  recipes: Recipe[];
  weeklyPlan: WeeklyPlan;
  onNavigate: (screen: Screen) => void;
  onRecipeClick: (recipe: Recipe) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ recipes, weeklyPlan, onNavigate, onRecipeClick }) => {
  const todayIndex = (() => {
    const d = new Date().getDay();
    return d === 0 ? 6 : d - 1;
  })();

  const todayPlan = weeklyPlan[todayIndex] || {};
  
  const getRecipe = (id?: string) => recipes.find(r => r.id === id);

  const meals = [
    { time: '08:30 AM', type: 'breakfast' as const, label: 'Desayuno', defaultTitle: 'Nada planeado', defaultImg: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=150&q=80', color: 'text-secondary', bgColor: 'bg-secondary/20' },
    { time: '01:30 PM', type: 'lunch' as const, label: 'Almuerzo', defaultTitle: 'Nada planeado', defaultImg: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80', color: 'text-primary', bgColor: 'bg-primary/20' },
    { time: '08:00 PM', type: 'dinner' as const, label: 'Cena', defaultTitle: 'Nada planeado', defaultImg: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=150&q=80', color: 'text-blue-400', bgColor: 'bg-blue-400/20' }
  ];

  return (
    <div className="flex flex-col gap-8 pb-10">
      {/* Daily Plan Section */}
      <section>
        <div className="flex justify-between items-end mb-5">
          <h2 className="text-2xl font-bold tracking-tight drop-shadow-sm">Plan de Hoy</h2>
          <button onClick={() => onNavigate('plan')} className="text-primary font-extrabold text-sm drop-shadow-sm">Calendario</button>
        </div>
        <div className="space-y-4">
          {meals.map((meal, idx) => {
            const entry: MealPlanEntry | undefined = todayPlan[meal.type];
            const recipe = entry?.recipeId ? getRecipe(entry.recipeId) : null;
            const hasEntry = !!(recipe || entry?.customText);
            
            return (
              <div key={idx} 
                   onClick={() => recipe ? onRecipeClick(recipe) : onNavigate('plan')}
                   className="group flex items-center gap-4 p-4 bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-3xl shadow-lg border border-white/20 active:scale-[0.98] transition-all cursor-pointer">
                <div className="relative shrink-0">
                  <div className={`size-20 rounded-2xl overflow-hidden shadow-sm ${!hasEntry ? 'opacity-30 grayscale' : ''}`}>
                    <img src={recipe?.image || meal.defaultImg} className="w-full h-full object-cover" alt={recipe?.name || entry?.customText || meal.defaultTitle} />
                  </div>
                  {hasEntry && (
                    <div className="absolute -top-2 -left-2 size-6 rounded-full bg-primary flex items-center justify-center shadow-lg border-2 border-white">
                      <span className="material-symbols-outlined text-[10px] text-background-dark font-black">check</span>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className={`inline-block px-2 py-0.5 rounded text-[9px] uppercase tracking-widest font-black ${meal.bgColor} ${meal.color} mb-1 shadow-sm`}>
                    {meal.label}
                  </div>
                  <h3 className={`font-bold text-lg leading-tight mb-1 ${!hasEntry ? 'text-slate-400 dark:text-slate-500' : ''}`}>
                    {recipe?.name || entry?.customText || 'Nada planeado'}
                  </h3>
                  <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                     <div className="flex items-center gap-1">
                       <span className="material-symbols-outlined text-sm">schedule</span>
                       <span className="text-xs font-bold">{meal.time}</span>
                     </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">
                  {recipe ? 'arrow_forward_ios' : entry?.customText ? 'edit' : 'add_circle'}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Assistant Banner */}
      <section 
        onClick={() => onNavigate('import')}
        className="relative overflow-hidden bg-primary rounded-[2.5rem] p-8 flex items-center gap-6 cursor-pointer active:scale-[0.98] transition-all shadow-[0_20px_40px_rgba(19,236,109,0.3)] group"
      >
        <div className="absolute -right-4 -top-4 size-32 bg-white/20 rounded-full blur-3xl group-hover:bg-white/40 transition-all"></div>
        <div className="size-16 bg-background-dark/90 rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-2xl ring-4 ring-white/10">
          <span className="material-symbols-outlined text-4xl font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
        </div>
        <div className="relative z-10 text-background-dark">
          <h4 className="font-bold text-2xl tracking-tighter">Chef AI Plus</h4>
          <p className="text-sm font-medium opacity-80 mt-1">Pídeme cualquier receta o usa tus ingredientes.</p>
        </div>
        <span className="material-symbols-outlined text-background-dark/30 text-4xl ml-auto">bolt</span>
      </section>

      {/* Recommended Section */}
      {recipes.length > 0 && (
        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-2xl font-bold tracking-tight">Tus Recetas</h2>
            <button onClick={() => onNavigate('recipes')} className="text-primary font-bold text-sm">Ver todas</button>
          </div>
          <div className="flex overflow-x-auto gap-5 pb-6 no-scrollbar -mx-6 px-6">
            {recipes.slice(0, 4).map((recipe: Recipe) => (
              <div key={recipe.id} 
                   onClick={() => onRecipeClick(recipe)}
                   className="min-w-[280px] bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-[2.5rem] overflow-hidden shadow-xl border border-white/20 cursor-pointer active:scale-[0.98] transition-all">
                <div className="h-44 bg-cover bg-center relative" style={{ backgroundImage: `url(${recipe.image})` }}>
                  {recipe.isFavorite && (
                    <div className="absolute top-4 left-4 size-9 bg-primary/90 backdrop-blur-md rounded-full flex items-center justify-center text-background-dark shadow-lg ring-2 ring-white/20">
                      <span className="material-symbols-outlined text-lg font-bold fill-1">favorite</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-xl mb-1 truncate">{recipe.name}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 line-clamp-1 leading-relaxed">{recipe.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-black rounded-full uppercase border border-primary/10">
                      {recipe.tags[0]}
                    </span>
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">schedule</span> {recipe.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomeView;
