
import React, { useState, useRef } from 'react';
import { User } from '../types';

interface SettingsViewProps {
  user: User | null;
  onLogout: () => void;
  onUpdateUser: (user: User) => void;
  onBack: () => void;
}

const CHEF_AVATARS = [
  'https://cdn-icons-png.flaticon.com/512/3565/3565418.png', // Chef male
  'https://cdn-icons-png.flaticon.com/512/2829/2829774.png', // Chef female
  'https://cdn-icons-png.flaticon.com/512/933/933333.png',   // Asian Chef
  'https://cdn-icons-png.flaticon.com/512/924/924874.png',   // Chef with mustache
  'https://cdn-icons-png.flaticon.com/512/3565/3565407.png', // Young Chef
  'https://cdn-icons-png.flaticon.com/512/2917/2917995.png', // Pastry Chef
];

const SettingsView: React.FC<SettingsViewProps> = ({ user, onLogout, onUpdateUser, onBack }) => {
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleReset = () => {
    if (confirm('¿Estás seguro de que quieres eliminar tus datos de este perfil? Esta acción no se puede deshacer.')) {
      if (user) {
        localStorage.removeItem(`user_recipes_${user.id}`);
        localStorage.removeItem(`weekly_plan_${user.id}`);
        window.location.reload();
      }
    }
  };

  const handleAvatarSelect = (url: string) => {
    if (user) {
      onUpdateUser({ ...user, avatar: url });
      setShowAvatarPicker(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        handleAvatarSelect(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;

  return (
    <div className="flex flex-col pb-20">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="size-10 rounded-full bg-white/20 dark:bg-slate-800 shadow-sm flex items-center justify-center border border-white/20 dark:border-slate-700 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-slate-800 dark:text-slate-200">arrow_back</span>
        </button>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Ajustes de Perfil</h1>
      </div>

      <div className="space-y-6">
        {/* Perfil Section */}
        <section className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-xl border border-white/20 dark:border-slate-700 text-center relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 size-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all"></div>
          <div className="relative z-10">
            <div 
              onClick={() => setShowAvatarPicker(true)}
              className="relative size-24 rounded-[2rem] bg-secondary/20 mx-auto mb-4 overflow-hidden ring-4 ring-white dark:ring-slate-700 shadow-2xl transition-all hover:scale-105 cursor-pointer group/avatar"
            >
              <img src={user?.avatar} className="w-full h-full object-cover" alt="Avatar" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-white">edit</span>
              </div>
            </div>
            <h3 className="font-black text-2xl text-slate-800 dark:text-white">{user?.username}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-6">{user?.email}</p>
            
            <div className="flex gap-2 justify-center">
              <button 
                onClick={() => setShowAvatarPicker(true)}
                className="px-6 py-2.5 bg-white/60 dark:bg-white/10 text-slate-700 dark:text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/80 transition-all border border-white/40 shadow-sm"
              >
                Cambiar Avatar
              </button>
              <button 
                onClick={onLogout}
                className="px-6 py-2.5 bg-danger/10 text-danger rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-danger hover:text-white transition-all shadow-sm"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </section>

        {/* Avatar Picker Modal */}
        {showAvatarPicker && (
          <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300">
            <div className="w-full max-w-sm glass-panel rounded-[3rem] p-8 shadow-2xl border border-white/20 animate-in zoom-in-95 duration-500">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-slate-800 dark:text-white tracking-tighter">Elige tu Chef</h3>
                <button onClick={() => setShowAvatarPicker(false)} className="size-10 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center text-slate-500">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {CHEF_AVATARS.map((url, i) => (
                  <button 
                    key={i}
                    onClick={() => handleAvatarSelect(url)}
                    className="aspect-square rounded-2xl bg-white/40 dark:bg-white/5 border border-white/20 p-2 hover:scale-105 active:scale-95 transition-all flex items-center justify-center overflow-hidden group"
                  >
                    <img src={url} className="w-full h-full object-contain group-hover:rotate-12 transition-transform" alt="Chef Avatar" />
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase text-slate-400 text-center tracking-widest">O sube tu propia foto</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-4 bg-primary text-background-dark rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                  <span className="material-symbols-outlined text-base">upload</span> Subir desde galería
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Guía de instalación rápida para iPhone */}
        {!isStandalone && (
          <section className="bg-primary/10 backdrop-blur-md border border-primary/20 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="material-symbols-outlined text-primary font-bold">install_mobile</span>
              <h2 className="font-bold text-primary">Usar como App nativa</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 font-medium">
              Para una experiencia completa e inmersiva:
            </p>
            <ol className="text-xs space-y-2 text-slate-500 dark:text-slate-400 list-decimal pl-4 font-bold uppercase tracking-tighter">
              <li>Toca el botón <strong>Compartir</strong> en Safari.</li>
              <li>Selecciona <strong>"Añadir a pantalla de inicio"</strong>.</li>
              <li>¡Disfruta de Receta IA a pantalla completa!</li>
            </ol>
          </section>
        )}

        {/* Preferencias Section */}
        <section className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-white/20 dark:border-slate-700">
          <h2 className="text-xs font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest mb-6 ml-1">Preferencias</h2>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">dark_mode</span>
                <span className="font-bold text-sm text-slate-800 dark:text-slate-200">Modo Inteligente</span>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative shadow-inner">
                <div className="absolute right-1 top-1 size-4 bg-white rounded-full shadow-md"></div>
              </div>
            </div>
            <div className="flex justify-between items-center opacity-70">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">notifications_active</span>
                <span className="font-bold text-sm text-slate-800 dark:text-slate-200">Alertas de Caducidad</span>
              </div>
              <span className="text-[10px] font-black text-primary border border-primary/30 px-2 py-0.5 rounded">ON</span>
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="mt-8">
          <h2 className="text-lg font-black text-danger mb-4 ml-1">Zona Crítica</h2>
          <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-3xl border border-danger/20 overflow-hidden shadow-xl">
            <div className="p-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">Limpiar mis datos</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Borra recetas y planificador de este perfil.</p>
              </div>
              <button 
                onClick={handleReset}
                className="px-4 py-2 border border-danger/30 rounded-xl text-danger font-black text-[10px] uppercase tracking-widest hover:bg-danger hover:text-white active:scale-95 transition-all shadow-sm"
              >
                Resetear
              </button>
            </div>
          </div>
        </section>

        <div className="text-center pt-8">
          <p className="text-[9px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-[0.2em] opacity-60">Receta IA Cloud Profile v2.1 • Gourmet Edition</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
