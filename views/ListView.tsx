
import React, { useState, useEffect, useMemo } from 'react';
import { Recipe, MasterShopItem, ScannedTicket } from '../types';

interface ListViewProps {
  recipes: Recipe[];
  onOpenScanner: () => void;
}

const MARKET_LOGOS = {
  'Mercadona': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_Mercadona.svg/1024px-Logo_Mercadona.svg.png',
  'Carrefour': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Carrefour_logo.svg/1024px-Carrefour_logo.svg.png',
  'Lidl': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Lidl-Logo.svg/1024px-Lidl-Logo.svg.png'
};

const PRICE_DATABASE: { [key: string]: { Mercadona: number; Carrefour: number; Lidl: number } } = {
  'leche': { Mercadona: 0.95, Carrefour: 1.05, Lidl: 0.92 },
  'huevos': { Mercadona: 2.45, Carrefour: 2.60, Lidl: 2.35 },
  'pan': { Mercadona: 0.85, Carrefour: 0.90, Lidl: 0.75 },
  'pollo': { Mercadona: 6.50, Carrefour: 6.80, Lidl: 6.40 },
  'arroz': { Mercadona: 1.20, Carrefour: 1.35, Lidl: 1.15 },
  'pasta': { Mercadona: 0.95, Carrefour: 1.10, Lidl: 0.89 },
  'tomate': { Mercadona: 1.80, Carrefour: 1.95, Lidl: 1.75 },
  'aceite': { Mercadona: 9.20, Carrefour: 9.50, Lidl: 8.90 },
  'default': { Mercadona: 2.50, Carrefour: 2.75, Lidl: 2.40 }
};

const ListView: React.FC<ListViewProps> = ({ recipes, onOpenScanner }) => {
  const [items, setItems] = useState<MasterShopItem[]>(() => {
    const saved = localStorage.getItem('shopping_list');
    return saved ? JSON.parse(saved) : [];
  });
  const [tickets, setTickets] = useState<ScannedTicket[]>(() => {
    const saved = localStorage.getItem('scanned_tickets');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState('');
  const [showRecipePicker, setShowRecipePicker] = useState(false);

  useEffect(() => {
    localStorage.setItem('shopping_list', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('scanned_tickets', JSON.stringify(tickets));
  }, [tickets]);

  const getPrices = (name: string) => {
    const key = Object.keys(PRICE_DATABASE).find(k => name.toLowerCase().includes(k)) || 'default';
    return PRICE_DATABASE[key];
  };

  const addItem = (name: string, quantity: string = '1') => {
    if (!name.trim()) return;
    const newPrices = getPrices(name);
    const newItem: MasterShopItem = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      quantity,
      completed: false,
      prices: newPrices
    };
    setItems(prev => [newItem, ...prev]);
    setInputValue('');
  };

  const addRecipeIngredients = (recipe: Recipe) => {
    const newItems = recipe.ingredients.map(ing => ({
      id: Math.random().toString(36).substr(2, 9),
      name: ing.name,
      quantity: ing.amount,
      completed: false,
      prices: getPrices(ing.name)
    }));
    setItems(prev => [...newItems, ...prev]);
    setShowRecipePicker(false);
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, completed: !i.completed } : i));
  };

  const sortedTickets = useMemo(() => {
    return [...tickets].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [tickets]);

  const comparisons = useMemo(() => {
    const markets = ['Mercadona', 'Carrefour', 'Lidl'];
    const results = markets.map(market => {
      const total = items.reduce((acc, item) => acc + (item.prices[market] || 0), 0);
      return {
        name: market,
        logo: MARKET_LOGOS[market as keyof typeof MARKET_LOGOS],
        total
      };
    });
    
    const sorted = [...results].sort((a, b) => a.total - b.total);
    const best = sorted[0] || { name: 'Mercadona', total: 0 };
    const worst = sorted[sorted.length - 1] || { name: 'Mercadona', total: 0 };
    
    return {
      best,
      all: results,
      savings: worst.total - best.total
    };
  }, [items]);

  return (
    <div className="flex flex-col gap-4 pb-32">
      {/* Quick Add Compact */}
      <div className="flex gap-2">
        <div className="relative flex-1 group">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addItem(inputValue)}
            placeholder="Añadir producto..."
            className="w-full bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border-none rounded-xl py-3 px-5 text-sm focus:ring-2 focus:ring-primary shadow-md shadow-black/5"
          />
          <button 
            onClick={() => addItem(inputValue)}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 size-8 bg-primary text-background-dark rounded-lg flex items-center justify-center shadow-md active:scale-90 transition-all"
          >
            <span className="material-symbols-outlined text-sm font-black">add</span>
          </button>
        </div>
        <button 
          onClick={() => setShowRecipePicker(true)}
          className="size-11 rounded-xl bg-white/40 dark:bg-slate-800/40 border border-white/20 backdrop-blur-md flex items-center justify-center text-slate-500 hover:text-primary transition-colors shadow-md"
        >
          <span className="material-symbols-outlined text-xl">menu_book</span>
        </button>
      </div>

      {/* Mis Tickets Compact */}
      {sortedTickets.length > 0 && (
        <section className="animate-in slide-in-from-left duration-500">
          <div className="flex items-center justify-between mb-2 px-1">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Tickets Recientes</h2>
            <button className="text-[9px] font-black uppercase text-primary">Ver todos</button>
          </div>
          <div className="flex overflow-x-auto gap-3 pb-2 no-scrollbar -mx-6 px-6">
            {sortedTickets.map((ticket) => (
              <div key={ticket.id} className="flex-none w-36 bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-2xl border border-white/20 p-2 shadow-md flex items-center gap-2 active:scale-95 transition-all">
                <div className="size-9 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center overflow-hidden shrink-0 border border-white/40">
                  <img src={ticket.thumbnail} className="w-full h-full object-cover opacity-80" alt="" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[9px] font-black text-slate-800 dark:text-white truncate uppercase tracking-tighter">{ticket.store}</h4>
                  <p className="text-[10px] font-black text-primary leading-tight">{ticket.total.toFixed(2)}€</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Comparison Summary Compact */}
      {items.length > 0 && (
        <div className="bg-primary/10 backdrop-blur-xl rounded-2xl p-3 border border-white/30 shadow-lg flex items-center justify-between animate-in zoom-in-95 duration-300">
          <div className="flex items-center gap-2">
            <div className="size-8 bg-white rounded-lg p-1.5 shadow-sm ring-1 ring-white/20">
              <img src={comparisons.best.logo} className="w-full h-full object-contain" alt="" />
            </div>
            <div>
              <h2 className="text-[10px] font-black text-slate-800 dark:text-white uppercase tracking-tighter">Mejor opción: {comparisons.best.name}</h2>
              <p className="text-[9px] text-primary font-bold">Ahorro: {comparisons.savings.toFixed(2)}€</p>
            </div>
          </div>
          <div className="text-right">
             <p className="text-sm font-black text-slate-800 dark:text-white">{comparisons.best.total.toFixed(2)}€</p>
          </div>
        </div>
      )}

      {/* Shopping List Items Compact */}
      <div className="space-y-2">
        {items.length > 0 ? (
          items.map((item) => {
            const bestPrice = item.prices[comparisons.best.name];
            return (
              <div 
                key={item.id}
                className={`group flex items-center gap-3 p-2.5 bg-white/40 dark:bg-slate-800/40 backdrop-blur-xl rounded-2xl border border-white/10 shadow-sm transition-all ${item.completed ? 'opacity-40 grayscale-[0.5]' : ''}`}
              >
                <button 
                  onClick={() => toggleItem(item.id)}
                  className={`size-6 rounded-lg border-2 flex items-center justify-center transition-all shrink-0 ${
                    item.completed ? 'bg-primary border-primary' : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {item.completed && <span className="material-symbols-outlined text-background-dark text-xs font-black">check</span>}
                </button>

                <div className="flex-1 min-w-0" onClick={() => toggleItem(item.id)}>
                  <div className="flex justify-between items-center gap-2">
                    <h4 className={`font-bold text-sm truncate ${item.completed ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-white'}`}>
                      {item.name}
                    </h4>
                    {!item.completed && (
                      <span className="text-[11px] font-black text-primary shrink-0">{bestPrice.toFixed(2)}€</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{item.quantity}</span>
                    <span className="text-[9px] font-bold text-slate-300">•</span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{comparisons.best.name}</span>
                  </div>
                </div>

                <button 
                  onClick={() => deleteItem(item.id)}
                  className="size-8 rounded-lg bg-danger/5 text-danger opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shrink-0"
                >
                  <span className="material-symbols-outlined text-base">close</span>
                </button>
              </div>
            );
          })
        ) : (
          <div className="py-12 text-center flex flex-col items-center">
            <span className="material-symbols-outlined text-4xl text-white/30 mb-2">shopping_basket</span>
            <p className="text-white/50 text-xs font-bold uppercase tracking-widest">Lista vacía</p>
          </div>
        )}
      </div>

      {/* Recipe Picker Modal */}
      {showRecipePicker && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-end animate-in fade-in duration-300">
          <div className="w-full max-w-[480px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl rounded-t-[2.5rem] p-6 max-h-[80vh] overflow-y-auto no-scrollbar shadow-2xl mx-auto border-t border-white/20">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-slate-800 dark:text-white">Importar Ingredientes</h3>
              <button 
                onClick={() => setShowRecipePicker(false)}
                className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-3">
              {recipes.length > 0 ? recipes.map(recipe => (
                <div 
                  key={recipe.id} 
                  onClick={() => addRecipeIngredients(recipe)}
                  className="group flex items-center gap-3 p-3 bg-white/50 dark:bg-slate-800/50 rounded-2xl border border-white/20 hover:bg-primary/10 transition-all cursor-pointer shadow-sm"
                >
                  <img src={recipe.image} className="size-12 rounded-xl object-cover" alt="" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white truncate">{recipe.name}</h4>
                    <p className="text-[9px] font-black text-primary uppercase tracking-widest">{recipe.ingredients.length} Productos</p>
                  </div>
                  <span className="material-symbols-outlined text-primary text-xl">add_circle</span>
                </div>
              )) : (
                <div className="py-10 text-center">
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">No hay recetas guardadas</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Scanner Action */}
      <div className="fixed bottom-24 right-6 z-30">
        <button 
          onClick={onOpenScanner}
          className="size-14 bg-secondary text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all border-4 border-white/40"
        >
          <span className="material-symbols-outlined text-2xl font-bold">receipt_long</span>
        </button>
      </div>
    </div>
  );
};

export default ListView;
