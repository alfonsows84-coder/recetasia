
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import Logo from '../components/Logo';

interface AuthViewProps {
  onLogin: (user: User) => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [rememberEmail, setRememberEmail] = useState(false);
  const [loading, setLoading] = useState(false);

  // Cargar email recordado al montar el componente
  useEffect(() => {
    const savedEmail = localStorage.getItem('remembered_chef_email');
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberEmail(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Guardar o borrar el email según la preferencia del usuario
    if (rememberEmail) {
      localStorage.setItem('remembered_chef_email', email);
    } else {
      localStorage.removeItem('remembered_chef_email');
    }

    // Simulamos un retraso de red
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('registered_users') || '[]');
      
      if (isLogin) {
        const user = users.find((u: any) => u.email === email && u.password === password);
        if (user) {
          onLogin({ id: user.id, username: user.username, email: user.email, avatar: user.avatar });
        } else {
          alert("Credenciales incorrectas. Prueba con: user@example.com / 123456");
          setLoading(false);
        }
      } else {
        const newUser = {
          id: Math.random().toString(36).substr(2, 9),
          username,
          email,
          password,
          avatar: `https://cdn-icons-png.flaticon.com/512/3565/3565418.png` // Default original chef icon
        };
        users.push(newUser);
        localStorage.setItem('registered_users', JSON.stringify(users));
        onLogin({ id: newUser.id, username: newUser.username, email: newUser.email, avatar: newUser.avatar });
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      {/* Contenedor con efecto cristal ultra-transparente */}
      <div className="w-full max-w-sm glass-panel rounded-[3rem] p-8 shadow-2xl animate-in zoom-in-95 duration-500 overflow-hidden relative">
        {/* Adornos visuales de luz de fondo */}
        <div className="absolute -top-24 -left-24 size-48 bg-primary/20 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-24 -right-24 size-48 bg-secondary/10 blur-3xl rounded-full"></div>

        <div className="text-center mb-8 relative z-10">
          <div className="inline-flex items-center justify-center mb-4">
            <Logo size={100} />
          </div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white tracking-tighter drop-shadow-sm">Receta IA</h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold mt-1">Tu asistente gourmet inteligente</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 ml-4 tracking-widest">Nombre de usuario</label>
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Chef Gourmet"
                className="w-full bg-white/50 dark:bg-slate-800/50 border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-primary transition-all shadow-sm"
              />
            </div>
          )}
          
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 ml-4 tracking-widest">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="chef@ejemplo.com"
              className="w-full bg-white/50 dark:bg-slate-800/50 border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-primary transition-all shadow-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 ml-4 tracking-widest">Contraseña</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-white/50 dark:bg-slate-800/50 border-none rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-primary transition-all shadow-sm"
            />
          </div>

          {isLogin && (
            <div className="flex items-center gap-3 ml-2 mt-1">
              <label className="relative flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={rememberEmail}
                  onChange={(e) => setRememberEmail(e.target.checked)}
                />
                <div className="w-10 h-5 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                <span className="ml-3 text-[10px] font-black uppercase text-slate-500 dark:text-slate-300 tracking-widest">Recordar email</span>
              </label>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full h-16 bg-primary text-background-dark font-black rounded-[2rem] shadow-xl shadow-primary/30 active:scale-95 transition-all flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <div className="size-6 border-4 border-background-dark/20 border-t-background-dark rounded-full animate-spin"></div>
            ) : (
              <>
                <span className="material-symbols-outlined font-black">login</span>
                {isLogin ? 'Iniciar Sesión' : 'Crear Perfil'}
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center relative z-10">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors"
          >
            {isLogin ? '¿No tienes cuenta? Regístrate aquí' : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthView;
