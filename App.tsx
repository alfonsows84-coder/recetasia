
import React, { useState, useEffect } from 'react';
import { Screen, Recipe, WeeklyPlan, MealTime, MealPlanEntry, User, ScannedTicket } from './types';
import HomeView from './views/HomeView';
import PantryView from './views/PantryView';
import RecipesView from './views/RecipesView';
import ListView from './views/ListView';
import ImportView from './views/ImportView';
import RecipeDetailView from './views/RecipeDetailView';
import ScannerView from './views/ScannerView';
import SettingsView from './views/SettingsView';
import PlanView from './views/PlanView';
import AuthView from './views/AuthView';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('active_session');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [activeScreen, setScreen] = useState<Screen>('home');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>({});

  const [currentDate] = useState(() => {
    const d = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' };
    const formatted = d.toLocaleDateString('es-ES', options);
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  });

  // Cargar datos cuando el usuario cambia
  useEffect(() => {
    if (currentUser) {
      const uId = currentUser.id;
      const savedRecipes = localStorage.getItem(`user_recipes_${uId}`);
      if (savedRecipes) setRecipes(JSON.parse(savedRecipes));
      else setRecipes([]);

      const savedPlan = localStorage.getItem(`weekly_plan_${uId}`);
      if (savedPlan) setWeeklyPlan(JSON.parse(savedPlan));
      else setWeeklyPlan({});
    }
  }, [currentUser]);

  // Guardar datos vinculados al usuario
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`user_recipes_${currentUser.id}`, JSON.stringify(recipes));
    }
  }, [recipes, currentUser]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`weekly_plan_${currentUser.id}`, JSON.stringify(weeklyPlan));
    }
  }, [weeklyPlan, currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('active_session', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('active_session');
    setScreen('home');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('active_session', JSON.stringify(updatedUser));
    
    // Update in registered users list too
    const users = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const updatedUsers = users.map((u: any) => u.id === updatedUser.id ? { ...u, ...updatedUser } : u);
    localStorage.setItem('registered_users', JSON.stringify(updatedUsers));
  };

  const selectedRecipe = recipes.find(r => r.id === selectedRecipeId) || null;

  const navigateToRecipe = (recipe: Recipe) => {
    setSelectedRecipeId(recipe.id);
    setScreen('recipe-detail');
  };

  const handleToggleFavorite = (recipeId: string) => {
    setRecipes(prev => prev.map(r => 
      r.id === recipeId ? { ...r, isFavorite: !r.isFavorite } : r
    ));
  };

  const handleUpdatePlan = (dayIndex: number, mealTime: MealTime, entry?: MealPlanEntry) => {
    setWeeklyPlan(prev => ({
      ...prev,
      [dayIndex]: {
        ...prev[dayIndex],
        [mealTime]: entry
      }
    }));
  };

  const renderScreen = () => {
    if (!currentUser) return <AuthView onLogin={handleLogin} />;

    switch (activeScreen) {
      case 'home':
        return <HomeView 
          recipes={recipes}
          weeklyPlan={weeklyPlan}
          onNavigate={(screen: Screen) => setScreen(screen)} 
          onRecipeClick={navigateToRecipe} 
        />;
      case 'plan':
        return <PlanView 
          recipes={recipes}
          weeklyPlan={weeklyPlan}
          onUpdatePlan={handleUpdatePlan}
          onRecipeClick={navigateToRecipe}
          onBack={() => setScreen('home')}
        />;
      case 'pantry':
        return <PantryView onNavigate={(s: Screen) => setScreen(s)} />;
      case 'recipes':
        return <RecipesView recipes={recipes} onRecipeClick={navigateToRecipe} />;
      case 'list':
        return <ListView recipes={recipes} onOpenScanner={() => setScreen('scanner')} />;
      case 'settings':
        return <SettingsView user={currentUser} onLogout={handleLogout} onUpdateUser={handleUpdateUser} onBack={() => setScreen('home')} />;
      case 'import':
        return <ImportView 
          onCancel={() => setScreen('home')} 
          onComplete={(r: Partial<Recipe>) => { 
            const newRecipe: Recipe = {
              id: Math.random().toString(36).substr(2, 9),
              name: r.name || 'Nueva Receta IA',
              description: r.description || 'Generada con Chef AI',
              image: r.image || 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
              time: r.time || '30 min',
              difficulty: (r.difficulty as any) || 'Medio',
              category: r.category || 'General',
              tags: r.tags || ['IA'],
              appliances: r.appliances || [],
              mealTime: r.mealTime as any || 'Comida',
              ingredients: r.ingredients || [],
              steps: r.steps || [],
              isFavorite: true,
              nutritionalInfo: r.nutritionalInfo
            };
            setRecipes(prev => [newRecipe, ...prev]);
            setScreen('recipes');
          }} 
        />;
      case 'recipe-detail':
        return selectedRecipe ? (
          <RecipeDetailView 
            recipe={selectedRecipe} 
            onBack={() => setScreen('home')} 
            onToggleFavorite={() => handleToggleFavorite(selectedRecipe.id)}
          />
        ) : null;
      case 'scanner':
        return <ScannerView onCancel={() => setScreen('list')} onResult={(items: string[], ticket?: ScannedTicket) => { 
          // El resultado del escaneo se maneja ahora en ListView mediante el almacenamiento local o eventos.
          // Aquí redirigimos simplemente.
          setScreen('list'); 
        }} />;
      default:
        return <HomeView recipes={recipes} weeklyPlan={weeklyPlan} onNavigate={setScreen} onRecipeClick={navigateToRecipe} />;
    }
  };

  const getPageTitle = () => {
    switch(activeScreen) {
      case 'home': return `¡Hola, ${currentUser?.username}!`;
      case 'plan': return 'Mi Planificador';
      case 'recipes': return 'Mis Recetas';
      case 'pantry': return 'Mi Despensa';
      case 'list': return 'Lista de Compra';
      case 'settings': return 'Ajustes';
      default: return 'Receta IA';
    }
  };

  const showNavbar = currentUser && !['import', 'recipe-detail', 'scanner', 'settings', 'plan'].includes(activeScreen);
  const showHeader = currentUser && !['import', 'recipe-detail', 'scanner', 'settings', 'plan'].includes(activeScreen);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-[480px] mx-auto shadow-2xl bg-white/20 dark:bg-black/30 backdrop-blur-[15px] border-x border-white/20 ring-1 ring-black/5">
      {showHeader && (
        <header className="sticky top-0 z-50 bg-white/10 dark:bg-black/10 backdrop-blur-3xl px-6 pt-12 pb-4 border-b border-white/10">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div 
                onClick={() => setScreen('settings')}
                className="size-10 rounded-full bg-white/20 dark:bg-slate-800/40 flex items-center justify-center overflow-hidden ring-2 ring-white/50 dark:ring-slate-800 cursor-pointer active:scale-95 transition-transform"
              >
                <img src={currentUser?.avatar || "https://picsum.photos/seed/chef/100"} className="w-full h-full object-cover" alt="Avatar" />
              </div>
              <div>
                <h1 className="text-xl font-bold leading-none tracking-tight text-slate-800 dark:text-white drop-shadow-sm">{getPageTitle()}</h1>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400 mt-1">{currentDate}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="size-10 rounded-full bg-white/30 dark:bg-slate-800/40 backdrop-blur-md shadow-sm flex items-center justify-center border border-white/20">
                <span className="material-symbols-outlined text-slate-800 dark:text-slate-200 text-xl">search</span>
              </button>
              <button 
                onClick={() => setScreen('settings')}
                className="size-10 rounded-full bg-white/30 dark:bg-slate-800/40 backdrop-blur-md shadow-sm flex items-center justify-center border border-white/20 active:bg-white/60"
              >
                <span className="material-symbols-outlined text-slate-800 dark:text-slate-200 text-xl">settings</span>
              </button>
            </div>
          </div>
        </header>
      )}

      <main className={`px-6 mt-4 flex-1 pb-32 ${!showHeader ? 'pt-4' : ''}`}>
        {renderScreen()}
      </main>

      {showNavbar && (
        <BottomNav activeScreen={activeScreen} setScreen={setScreen} />
      )}
    </div>
  );
};

export default App;
