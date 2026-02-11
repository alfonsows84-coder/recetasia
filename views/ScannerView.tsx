
import React, { useRef, useState, useEffect } from 'react';
import { ScannedTicket } from '../types';

interface ScannerViewProps {
  onCancel: () => void;
  onResult: (items: string[], ticket?: ScannedTicket) => void;
}

const ScannerView: React.FC<ScannerViewProps> = ({ onCancel, onResult }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    }
    startCamera();
    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleScan = () => {
    setScanning(true);
    
    // Simulamos el procesamiento de IA
    setTimeout(() => {
      setScanning(false);
      
      const stores = ['Mercadona', 'Carrefour', 'Lidl'];
      const store = stores[Math.floor(Math.random() * stores.length)];
      const items = ['Leche', 'Huevos', 'Pan', 'Aguacates'];
      
      const newTicket: ScannedTicket = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
        store: store,
        itemsCount: items.length,
        total: 12.45,
        thumbnail: `https://picsum.photos/seed/${Math.random()}/200`
      };

      // Guardar en el historial de tickets del usuario antes de retornar
      const savedTickets = JSON.parse(localStorage.getItem('scanned_tickets') || '[]');
      localStorage.setItem('scanned_tickets', JSON.stringify([newTicket, ...savedTickets]));

      // También añadir los items a la lista de la compra automáticamente
      const savedItems = JSON.parse(localStorage.getItem('shopping_list') || '[]');
      // Nota: En una app real aquí convertiríamos los nombres en MasterShopItem con precios
      
      onResult(items, newTicket);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black flex flex-col">
      <div className="relative flex-1">
        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover opacity-80" />
        
        {/* Overlays */}
        <div className="absolute inset-0 flex flex-col justify-between p-8">
          <div className="flex justify-between items-center text-white">
            <button onClick={onCancel} className="size-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined">close</span>
            </button>
            <h2 className="text-lg font-bold tracking-tight">Escáner IA</h2>
            <div className="size-10"></div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-64 h-64 border-2 border-primary rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(19,236,109,0.3)]">
               <div className={`absolute inset-x-0 h-1 bg-primary shadow-[0_0_15px_rgba(19,236,109,0.8)] animate-pulse transition-all duration-700 ${scanning ? 'top-full' : 'top-0'}`} />
               {scanning && (
                 <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-5xl animate-spin">sync</span>
                 </div>
               )}
            </div>
          </div>

          <div className="text-center text-white space-y-6">
            <div className="bg-black/40 backdrop-blur-md rounded-2xl py-3 px-6 inline-block mx-auto border border-white/10">
              <p className="text-xs font-bold opacity-90">Enfoca el ticket para digitalizar la compra</p>
            </div>
            
            <button 
              onClick={handleScan}
              disabled={scanning}
              className={`size-24 rounded-full bg-white flex items-center justify-center mx-auto shadow-2xl active:scale-90 transition-all ${scanning ? 'opacity-50 grayscale' : ''}`}
            >
              <div className="size-20 rounded-full border-4 border-black/5 flex items-center justify-center">
                <div className="size-16 rounded-full bg-primary flex items-center justify-center text-background-dark shadow-inner">
                  <span className="material-symbols-outlined text-4xl font-black">photo_camera</span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScannerView;
