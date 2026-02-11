
import React, { useState, useMemo } from 'react';
import { PANTRY_ITEMS } from '../mockData';
import { Screen, PantryItem } from '../types';

interface PantryViewProps {
  onNavigate: (screen: Screen) => void;
}

const PantryView: React.FC<PantryViewProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todo');

  // Obtener categorías únicas de los items de la despensa
  const categories = useMemo(() => {
    const cats = ['Todo', ...new Set(PANTRY_ITEMS.map(item => item.category))];
    return cats;
  }, []);

  // Filtrar items por búsqueda y categoría
  const filteredItems = useMemo(() => {
    return PANTRY_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'Todo' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      {/* Search Bar Funcional */}
      <div className="relative group">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar ingredientes..."
          className="w-full bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary shadow-lg shadow-black/5 transition-all"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 size-6 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-500"
          >
            <span className="material-symbols-outlined text-xs">close</span>
          </button>
        )}
      </div>

      {/* Selector de Categorías */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-black whitespace-nowrap transition-all border ${
              activeCategory === cat 
                ? 'bg-primary text-background-dark border-primary shadow-lg shadow-primary/20 scale-105' 
                : 'bg-white/30 dark:bg-slate-800/30 text-slate-500 border-white/20 hover:bg-white/50'
            } uppercase tracking-widest`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Priority Section - Solo se muestra cuando no hay filtros activos para no saturar */}
      {!searchQuery && activeCategory === 'Todo' && (
        <section className="animate-in slide-in-from-left duration-500">
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="text-lg font-black tracking-tight flex items-center gap-2">
              <span className="material-symbols-outlined text-danger text-xl">temp_preferences_custom</span>
              Cocina con Prioridad
            </h2>
            <button className="text-primary text-[10px] font-black uppercase tracking-widest">Ver todo</button>
          </div>
          <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-4 px-4 snap-x">
            {[
              { id: '1', title: 'Salmón con Espárragos', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=300&q=80', tag: 'URGENTE', tagColor: 'bg-danger' },
              { id: '2', title: 'Ensalada Primavera', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80', tag: 'PRONTO', tagColor: 'bg-warning' }
            ].map((item) => (
              <div key={item.id} className="flex-none w-72 snap-start bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-[2rem] overflow-hidden border border-white/20 shadow-xl">
                <div className="relative h-32 w-full bg-cover bg-center" style={{ backgroundImage: `url(${item.img})` }}>
                  <div className={`absolute top-3 left-3 ${item.tagColor} text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-lg`}>
                    {item.tag}
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm">{item.title}</h3>
                    <p className="text-slate-500 dark:text-primary/70 text-[10px] font-bold uppercase tracking-tighter mt-0.5">Basado en tu stock</p>
                  </div>
                  <button className="size-10 bg-primary text-background-dark rounded-xl flex items-center justify-center shadow-lg active:scale-90 transition-all">
                    <span className="material-symbols-outlined font-black">add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Inventory List Dinámica */}
      <section className="flex-1 pb-10">
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-lg font-black tracking-tight">
            {activeCategory === 'Todo' ? 'Mi Despensa' : activeCategory}
            <span className="ml-2 text-sm font-bold text-slate-400">({filteredItems.length})</span>
          </h2>
          <div className="flex gap-3">
            <button className="size-8 rounded-lg bg-white/30 flex items-center justify-center text-slate-500">
              <span className="material-symbols-outlined text-lg">sort_by_alpha</span>
            </button>
            <button className="size-8 rounded-lg bg-white/30 flex items-center justify-center text-slate-500">
              <span className="material-symbols-outlined text-lg">filter_list</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {filteredItems.length > 0 ? (
            filteredItems.map((item: PantryItem) => (
              <div key={item.id} className={`group bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border-l-4 ${
                item.status === 'critical' ? 'border-danger shadow-danger/5' : 
                item.status === 'warning' ? 'border-warning shadow-warning/5' : 'border-primary shadow-primary/5'
              } rounded-2xl p-4 flex items-center justify-between shadow-xl border border-white/10 active:scale-[0.98] transition-all`}>
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-2xl bg-white/50 dark:bg-slate-900/50 flex items-center justify-center text-2xl shadow-inner group-hover:rotate-12 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">{item.name}</h4>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{item.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black ${
                    item.status === 'critical' ? 'bg-danger/10 text-danger border-danger/20' : 
                    item.status === 'warning' ? 'bg-warning/10 text-warning border-warning/20' : 
                    'bg-primary/10 text-primary border-primary/20'
                  } border mb-1 uppercase tracking-tighter`}>
                    {item.status === 'critical' ? 'Expira Hoy' : item.status === 'warning' ? 'Próximo a expirar' : 'Fresco'}
                  </div>
                  <p className="text-xs font-black text-slate-600 dark:text-slate-300">{item.quantity}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center flex flex-col items-center animate-in zoom-in duration-300">
              <div className="size-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-4 border border-white/20">
                <span className="material-symbols-outlined text-4xl text-slate-400">inventory_2</span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Sin existencias</h3>
              <p className="text-xs text-slate-500 max-w-[200px] mx-auto mt-1">No encontramos productos en la categoría "{activeCategory}" que coincidan con tu búsqueda.</p>
              <button 
                onClick={() => {setActiveCategory('Todo'); setSearchQuery('');}}
                className="mt-6 text-primary font-black uppercase text-[10px] tracking-widest border border-primary/30 px-6 py-2 rounded-full"
              >
                Limpiar Filtros
              </button>
            </div>
          )}
        </div>
      </section>
      
      {/* Botón flotante para añadir a despensa (estilo consistente) */}
      <div className="fixed bottom-24 right-6 z-30">
        <button 
          className="size-14 bg-primary text-background-dark rounded-full shadow-[0_15px_30px_rgba(19,236,109,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all border-4 border-white/40"
        >
          <span className="material-symbols-outlined text-3xl font-bold">add_shopping_cart</span>
        </button>
      </div>
    </div>
  );
};

export default PantryView;
