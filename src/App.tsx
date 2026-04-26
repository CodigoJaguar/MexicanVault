/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  StickyNote, 
  Home, 
  LogOut, 
  Camera, 
  Music, 
  Save,
  X
} from 'lucide-react';

// --- Types ---
type Tab = 'Inicio' | 'Perfil' | 'Notas' | 'Ambiente';

interface Artist {
  id: number;
  name: string;
  image: string;
  hoverNote?: string;
}

// --- Constants ---
const MEXICAN_ARTISTS: Artist[] = [
  {
    id: 1,
    name: "Christian Nodal",
    image: "https://images.unsplash.com/photo-1542628682-88321d2a4828?q=80&w=800&auto=format&fit=crop", // Placeholder for Latin musician feel
    hoverNote: "Puto infiel maestro, el puto amo"
  },
  {
    id: 2,
    name: "Vicente Fernández",
    image: "https://images.unsplash.com/photo-1514525253361-b83f859b73c0?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Juan Gabriel",
    image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Frida Kahlo",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Peso Pluma",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Thalía",
    image: "https://images.unsplash.com/photo-1516575334481-f85287c2c82d?q=80&w=800&auto=format&fit=crop",
  }
];

// --- Components ---

const Modal = ({ isOpen, onClose, message }: { isOpen: boolean, onClose: () => void, message: string }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-12 bg-black/90 backdrop-blur-xl text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="max-w-xl w-full"
        >
          <div className="serif text-6xl md:text-8xl italic text-white mb-12 leading-tight">
            {message}
          </div>
          <button 
            onClick={onClose}
            className="text-[10px] tracking-[0.4em] uppercase border border-white/30 px-10 py-4 hover:bg-white hover:text-black transition-all text-white font-bold"
          >
            Entendido
          </button>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('Inicio');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Handle Login
  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  // Handle Tab Switch
  const handleTabChange = (tab: Tab) => {
    if (tab === 'Perfil') {
      setShowProfileModal(true);
    }
    setActiveTab(tab);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-xs text-center space-y-12"
        >
          <h1 className="serif text-8xl italic tracking-tighter text-ink">Access.</h1>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-zinc-800 py-3 focus:outline-none focus:border-white text-xs tracking-widest uppercase text-ink transition-colors"
                placeholder="USERID"
                required
              />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-zinc-800 py-3 focus:outline-none focus:border-white text-xs tracking-widest uppercase text-ink transition-colors"
                placeholder="SECRETCODE"
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-ink text-bg py-5 text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-zinc-200 transition-all active:scale-[0.98]"
            >
              Enter the System
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-ink selection:bg-accent selection:text-white">
      {/* Header / Tabs */}
      <header className="fixed top-0 left-0 right-0 bg-bg/80 backdrop-blur-md z-40 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-12 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="serif text-3xl italic tracking-tight">The Mexican Vault</span>
          </div>
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="text-[10px] tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity"
          >
            Exit
          </button>
        </div>
        <nav className="max-w-7xl mx-auto px-12 flex space-x-12 pb-2">
          {['Inicio', 'Perfil', 'Notas', 'Ambiente'].map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab as Tab)}
              className={`pb-4 text-[11px] tracking-[0.3em] uppercase transition-all border-b-2 font-bold ${
                activeTab === tab 
                  ? 'border-accent text-accent' 
                  : 'border-transparent text-zinc-600 hover:text-zinc-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </header>

      {/* Content Area */}
      <main className="max-w-7xl mx-auto px-12 pt-48 pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'Inicio' && (
            <motion.div 
              key="inicio"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {MEXICAN_ARTISTS.map((artist) => (
                  <motion.div 
                    key={artist.id}
                    className="group relative border border-zinc-900 bg-zinc-950/50 aspect-[4/5] flex flex-col justify-end p-8 overflow-hidden"
                  >
                    <img 
                      src={artist.image} 
                      alt={artist.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-700 group-hover:scale-105"
                    />
                    
                    <div className="relative z-10">
                      <div className="serif text-5xl italic leading-none mb-3 opacity-90">{artist.name}</div>
                      <div className="text-[10px] tracking-[0.2em] font-bold uppercase opacity-40">Música Mexicana</div>
                    </div>

                    {/* Hover Message for Nodal */}
                    {artist.hoverNote && (
                      <div className="absolute inset-0 bg-accent z-20 flex items-center justify-center p-12 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                        <p className="text-white text-3xl serif italic leading-tight">
                          {artist.hoverNote}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Perfil' && (
            <motion.div 
              key="perfil"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto"
            >
              <div className="border border-zinc-900 p-16 space-y-12">
                <div className="serif text-7xl italic leading-none">Profile.</div>
                
                <div className="space-y-8">
                  {[
                    { label: 'Identifier', value: email },
                    { label: 'Status', value: 'Legendary' },
                    { label: 'Location', value: 'CDMX' },
                    { label: 'Origin', value: 'México' }
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-baseline border-b border-zinc-900 pb-4">
                      <span className="text-[10px] tracking-widest uppercase opacity-40 font-bold">{item.label}</span>
                      <span className="text-lg opacity-80">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Notas' && (
            <motion.div 
              key="notas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto space-y-12"
            >
              <div className="space-y-4">
                <h2 className="serif text-6xl italic leading-none">Express<br/>Yourself.</h2>
                <p className="text-[10px] tracking-[0.2em] uppercase opacity-40 font-bold">Write into the void.</p>
              </div>
              
              <div className="space-y-8">
                <textarea 
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="..."
                  className="w-full h-80 bg-zinc-950 border border-zinc-900 p-10 text-xl md:text-2xl focus:outline-none focus:border-accent transition-colors resize-none opacity-80"
                />
                <button 
                  onClick={() => {
                    if (noteContent.trim()) {
                      setShowNotesModal(true);
                    }
                  }}
                  className="px-16 py-5 bg-ink text-bg text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-white transition-all active:scale-[0.98]"
                >
                  Guardar Nota
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'Ambiente' && (
            <motion.div 
              key="ambiente"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-12"
            >
              <div className="space-y-4">
                <h2 className="serif text-6xl italic leading-none">The Stack.</h2>
                <p className="text-[10px] tracking-[0.2em] uppercase opacity-40 font-bold">Infraestructura y Herramientas</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-900 border border-zinc-900">
                {[
                  { title: 'React 19', desc: 'Biblioteca de interfaz para componentes dinámicos.' },
                  { title: 'Vite', desc: 'Herramienta de compilación ultra rápida.' },
                  { title: 'TypeScript', desc: 'Tipado estático para robustez del código.' },
                  { title: 'Tailwind CSS 4', desc: 'Motor de diseño atómico de última generación.' },
                  { title: 'Motion', desc: 'Framework de animaciones para transiciones fluidas.' },
                  { title: 'Lucide', desc: 'Iconografía vectorial minimalista.' }
                ].map((tech) => (
                  <div key={tech.title} className="bg-bg p-8 hover:bg-zinc-950 transition-colors">
                    <div className="serif text-2xl italic mb-2">{tech.title}</div>
                    <p className="text-sm opacity-50 font-medium leading-relaxed">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modals */}
      <Modal 
        isOpen={showProfileModal} 
        onClose={() => setShowProfileModal(false)} 
        message="Aqui estan tus putos datos alv" 
      />
      <Modal 
        isOpen={showNotesModal} 
        onClose={() => setShowNotesModal(false)} 
        message="Que chinge su madre el América" 
      />
    </div>
  );
}
