
import React, { useState } from 'react';
import ClockDisplay from './components/ClockDisplay';
import TerminalTip from './components/TerminalTip';
import { ThemeMode } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(ThemeMode.DARK);

  const themeStyles = {
    [ThemeMode.DARK]: {
      bg: 'bg-slate-950',
      glow1: 'bg-blue-600/10',
      glow2: 'bg-yellow-600/10',
      accent: 'text-blue-400',
      gridOpacity: 'opacity-[0.03]'
    },
    [ThemeMode.PYTHON]: {
      bg: 'bg-[#0e1d2e]',
      glow1: 'bg-[#3776AB]/20',
      glow2: 'bg-[#FFD43B]/10',
      accent: 'text-[#FFD43B]',
      gridOpacity: 'opacity-[0.05]'
    },
    [ThemeMode.CYBER]: {
      bg: 'bg-black',
      glow1: 'bg-[#39ff14]/10',
      glow2: 'bg-[#39ff14]/5',
      accent: 'text-[#39ff14]',
      gridOpacity: 'opacity-[0.08]'
    }
  };

  const currentStyle = themeStyles[theme];

  return (
    <div className={`min-h-screen ${currentStyle.bg} flex flex-col items-center justify-center relative overflow-hidden p-4 md:p-8 transition-colors duration-700`}>
      {/* Background Decorative Elements */}
      <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] ${currentStyle.glow1} rounded-full blur-[120px] transition-colors duration-1000`} />
      <div className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] ${currentStyle.glow2} rounded-full blur-[120px] transition-colors duration-1000`} />
      
      {/* Header */}
      <header className="absolute top-0 left-0 w-full p-6 flex flex-col md:flex-row justify-between items-center z-20 space-y-4 md:space-y-0">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path d="M50 5 C25.1 5 25.1 16.2 25.1 16.2 L25.1 27.5 L50.2 27.5 L50.2 31.1 L15.6 31.1 C15.6 31.1 5 31.1 5 53.7 C5 76.3 15.6 76.3 15.6 76.3 L25.1 76.3 L25.1 63.8 C25.1 63.8 25.1 52.5 37.6 52.5 L62.7 52.5 C62.7 52.5 75.3 52.5 75.3 41.2 L75.3 18.7 C75.3 18.7 75.3 5 50 5 Z" fill="#3776AB" />
              <path d="M50 95 C74.9 95 74.9 83.8 74.9 83.8 L74.9 72.5 L49.8 72.5 L49.8 68.9 L84.4 68.9 C84.4 68.9 95 68.9 95 46.3 C95 23.7 84.4 23.7 84.4 23.7 L74.9 23.7 L74.9 36.2 C74.9 36.2 74.9 47.5 62.4 47.5 L37.3 47.5 C37.3 47.5 24.7 47.5 24.7 58.8 L24.7 81.3 C24.7 81.3 24.7 95 50 95 Z" fill="#FFD43B" />
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white/90">
            Pythonic<span className={currentStyle.accent}>Time</span>
          </h1>
        </div>

        {/* Theme Switcher */}
        <div className="flex bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
          {(Object.values(ThemeMode) as ThemeMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setTheme(mode)}
              className={`px-4 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest transition-all duration-300 ${
                theme === mode 
                  ? 'bg-white/20 text-white shadow-lg' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="hidden lg:flex space-x-6 text-xs font-mono text-slate-500 uppercase tracking-widest">
          <span>Env: {theme.toUpperCase()}</span>
          <span>Status: Runtime_OK</span>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="z-10 w-full max-w-4xl flex flex-col items-center">
        <ClockDisplay theme={theme} />
        <TerminalTip theme={theme} />
      </main>

      {/* Updated Footer with Year and Animated System Info */}
      <footer className="absolute bottom-6 w-full px-8 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-slate-600 gap-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 animate-status-live cursor-default select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            <span className="tracking-widest font-bold text-green-500/80">SYSTEM_LIVE</span>
          </div>
          <span className="opacity-60">YEAR: {new Date().getFullYear()}</span>
        </div>
        
        <div className="flex items-center gap-4 text-center">
          <span>&copy; {new Date().getFullYear()} Pythonic Time - Developer Dashboard</span>
          <span className="hidden md:inline opacity-30">|</span>
          <span className="opacity-60">Powered by Gemini Flash</span>
        </div>

        <div className="hidden md:block opacity-40">
          v1.2.0-stable
        </div>
      </footer>

      {/* Grid Pattern Overlay */}
      <div 
        className={`absolute inset-0 pointer-events-none ${currentStyle.gridOpacity} transition-opacity duration-1000`} 
        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />
    </div>
  );
};

export default App;
