
import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
  activeScreen: Screen;
  setScreen: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setScreen }) => {
  const tabs: { id: Screen; icon: string; label: string }[] = [
    { id: 'home', icon: 'home', label: 'Inicio' },
    { id: 'pantry', icon: 'inventory_2', label: 'Despensa' },
    { id: 'recipes', icon: 'menu_book', label: 'Recetas' },
    { id: 'list', icon: 'shopping_basket', label: 'Lista' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white/40 dark:bg-slate-900/50 backdrop-blur-3xl border-t border-white/20 px-8 flex justify-between items-center z-40 pb-4 max-w-[480px] mx-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setScreen(tab.id)}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeScreen === tab.id ? 'text-primary scale-110' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <span className={`material-symbols-outlined ${activeScreen === tab.id ? 'fill-1' : ''}`}
                style={{ fontVariationSettings: activeScreen === tab.id ? "'FILL' 1" : "" }}>
            {tab.icon}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>
        </button>
      ))}
      <button 
        onClick={() => setScreen('import')}
        className="absolute -top-10 left-1/2 -translate-x-1/2 size-16 bg-primary text-background-dark rounded-full shadow-[0_10px_30px_rgba(19,236,109,0.4)] flex items-center justify-center border-4 border-white/40 dark:border-slate-800/40 hover:scale-105 active:scale-95 transition-all"
      >
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </button>
    </nav>
  );
};

export default BottomNav;
