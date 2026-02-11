
import React, { useState, useRef } from 'react';
import { extractRecipeFromText, generateRecipeFromPrompt, extractRecipeFromImage } from '../geminiService';
import { Recipe } from '../types';

interface ImportViewProps {
  onComplete: (recipe: Partial<Recipe>) => void;
  onCancel: () => void;
}

type Mode = 'import' | 'generate' | 'image';

const ImportView: React.FC<ImportViewProps> = ({ onComplete, onCancel }) => {
  const [mode, setMode] = useState<Mode>('generate');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageMime(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setSelectedImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAction = async () => {
    if (mode !== 'image' && !text.trim()) return;
    if (mode === 'image' && !selectedImage) return;
    
    setLoading(true);
    try {
      let recipe;
      if (mode === 'import') {
        recipe = await extractRecipeFromText(text);
      } else if (mode === 'generate') {
        recipe = await generateRecipeFromPrompt(text);
      } else if (mode === 'image' && selectedImage) {
        // Remove the data:image/xxx;base64, prefix
        const base64Data = selectedImage.split(',')[1];
        recipe = await extractRecipeFromImage(base64Data, imageMime);
        // If image processing succeeds, use the selected image as the recipe image
        if (recipe) recipe.image = selectedImage;
      }
      onComplete(recipe);
    } catch (error: any) {
      console.error("Action Error:", error);
      alert("Hubo un error con la IA. Prueba con una descripción o imagen más clara.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between h-16 mb-6">
        <button onClick={onCancel} className="size-10 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h1 className="text-lg font-bold">Crea tu Receta</h1>
        <div className="size-10"></div>
      </div>

      {/* Tabs Selector */}
      <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl mb-8 overflow-hidden">
        <button 
          onClick={() => setMode('generate')}
          className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all flex items-center justify-center gap-1.5 ${mode === 'generate' ? 'bg-white dark:bg-slate-800 shadow-sm text-primary' : 'text-slate-500'}`}
        >
          <span className="material-symbols-outlined text-base">auto_awesome</span>
          IA
        </button>
        <button 
          onClick={() => setMode('image')}
          className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all flex items-center justify-center gap-1.5 ${mode === 'image' ? 'bg-white dark:bg-slate-800 shadow-sm text-primary' : 'text-slate-500'}`}
        >
          <span className="material-symbols-outlined text-base">photo_camera</span>
          FOTO
        </button>
        <button 
          onClick={() => setMode('import')}
          className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all flex items-center justify-center gap-1.5 ${mode === 'import' ? 'bg-white dark:bg-slate-800 shadow-sm text-primary' : 'text-slate-500'}`}
        >
          <span className="material-symbols-outlined text-base">content_paste</span>
          TEXTO
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="text-center px-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-[2rem] bg-primary/10 text-primary mb-4 shadow-inner">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              {mode === 'generate' ? 'bolt' : mode === 'image' ? 'image_search' : 'import_contacts'}
            </span>
          </div>
          <h2 className="text-2xl font-black tracking-tight mb-2">
            {mode === 'generate' ? 'Chef AI Creativo' : mode === 'image' ? 'Escáner de Recetas' : 'Importación Rápida'}
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            {mode === 'generate' 
              ? 'Pídeme cualquier plato o usa tus ingredientes sobrantes y diseñaré la receta perfecta.'
              : mode === 'image'
              ? 'Sube una foto de un libro de cocina o una nota manuscrita y la IA la digitalizará.'
              : 'Pega el texto de un blog o un mensaje y extraeremos los datos automáticamente.'}
          </p>
        </div>

        <div className="relative flex-1 min-h-[250px] group">
          {mode === 'image' ? (
            <div 
              onClick={() => !loading && fileInputRef.current?.click()}
              className={`w-full h-full rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-all overflow-hidden ${selectedImage ? 'border-none' : ''}`}
            >
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageSelect} />
              
              {selectedImage ? (
                <div className="relative w-full h-full">
                  <img src={selectedImage} className="w-full h-full object-cover" alt="Selected" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <span className="bg-white text-background-dark px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest">Cambiar imagen</span>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
                    className="absolute top-4 right-4 size-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-danger shadow-lg"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ) : (
                <>
                  <span className="material-symbols-outlined text-5xl text-slate-300 mb-2">add_photo_alternate</span>
                  <p className="text-sm font-bold text-slate-400">Tocar para seleccionar imagen</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Soporta JPG, PNG y capturas</p>
                </>
              )}
            </div>
          ) : (
            <textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full h-full resize-none rounded-[2.5rem] border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-7 text-base focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none"
              placeholder={mode === 'generate' 
                ? "Ej: Crea una cena rápida con pollo y brócoli, estilo asiático..."
                : "Pega aquí el texto de la receta..."}
            />
          )}

          {loading && (
            <div className="absolute inset-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm rounded-[2.5rem] flex flex-col items-center justify-center animate-in fade-in z-10">
              <div className="relative">
                <div className="size-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <span className="material-symbols-outlined absolute inset-0 flex items-center justify-center text-primary text-3xl font-bold animate-pulse">auto_awesome</span>
              </div>
              <p className="mt-6 font-black text-primary animate-pulse tracking-widest text-xs uppercase">Cocinando con IA...</p>
              <p className="text-[10px] text-slate-400 font-bold mt-2">Analizando ingredientes y pasos</p>
            </div>
          )}
        </div>

        {/* Hints */}
        {mode !== 'image' && (
          <div className="flex flex-wrap gap-2 justify-center pb-4">
            {(mode === 'generate' 
              ? ['Cenas ligeras', 'Postres fit', 'Menú de hoy', 'Vegano'] 
              : ['Blog de cocina', 'WhatsApp', 'Notas']
            ).map(hint => (
              <button 
                key={hint} 
                onClick={() => mode === 'generate' && setText(`Crea una receta de ${hint.toLowerCase()}...`)}
                className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-primary/10 hover:text-primary transition-all"
              >
                {hint}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Action Button */}
      <div className="mt-4 pb-10">
        <button 
          onClick={handleAction}
          disabled={loading || (mode === 'image' ? !selectedImage : !text.trim())}
          className={`w-full h-16 rounded-[2rem] bg-primary text-background-dark font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-primary/30 active:scale-95 transition-all disabled:opacity-30 disabled:grayscale`}
        >
          {loading ? (
            <span className="text-sm font-black uppercase tracking-widest">Generando...</span>
          ) : (
            <>
              <span className="material-symbols-outlined font-black">
                {mode === 'generate' ? 'magic_button' : mode === 'image' ? 'document_scanner' : 'bolt'}
              </span>
              {mode === 'generate' ? 'Generar con IA' : mode === 'image' ? 'Digitalizar Foto' : 'Procesar Texto'}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ImportView;
