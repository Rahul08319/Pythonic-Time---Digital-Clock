
import React, { useEffect, useState } from 'react';
import { fetchPythonTip } from '../services/geminiService';
import { PythonTip, ThemeMode } from '../types';

interface TerminalTipProps {
  theme: ThemeMode;
}

const TerminalTip: React.FC<TerminalTipProps> = ({ theme }) => {
  const [tip, setTip] = useState<PythonTip | null>(null);
  const [loading, setLoading] = useState(true);

  const getNewTip = async () => {
    setLoading(true);
    const data = await fetchPythonTip();
    setTip(data);
    setLoading(false);
  };

  useEffect(() => {
    getNewTip();
    const interval = setInterval(getNewTip, 60000 * 5); // Every 5 minutes
    return () => clearInterval(interval);
  }, []);

  const themeConfig = {
    [ThemeMode.DARK]: {
      panel: 'bg-slate-800/80',
      body: 'bg-black/40',
      headerText: 'text-slate-400',
      title: 'text-yellow-400',
      code: 'text-green-400',
      explanation: 'text-slate-300',
      prompt: 'text-blue-400',
      btn: 'text-blue-400 hover:text-blue-300',
      cursor: 'bg-blue-400'
    },
    [ThemeMode.PYTHON]: {
      panel: 'bg-[#2b5b84]',
      body: 'bg-[#102a43]',
      headerText: 'text-blue-200/70',
      title: 'text-[#FFD43B]',
      code: 'text-[#ffe873]',
      explanation: 'text-slate-100',
      prompt: 'text-[#FFD43B]',
      btn: 'text-yellow-400 hover:text-yellow-200',
      cursor: 'bg-[#FFD43B]'
    },
    [ThemeMode.CYBER]: {
      panel: 'bg-zinc-900',
      body: 'bg-black',
      headerText: 'text-[#39ff14]/50',
      title: 'text-[#39ff14]',
      code: 'text-[#39ff14]',
      explanation: 'text-[#39ff14]/80',
      prompt: 'text-[#39ff14]',
      btn: 'text-[#39ff14] hover:brightness-125',
      cursor: 'bg-[#39ff14]'
    }
  };

  const style = themeConfig[theme];

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 glass-panel rounded-xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.02]">
      <div className={`${style.panel} px-4 py-2 flex items-center justify-between border-b border-white/10 transition-colors duration-500`}>
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className={`text-xs font-mono ${style.headerText}`}>bash — python_wisdom.py</div>
        <button 
          onClick={getNewTip}
          className={`text-xs ${style.btn} font-mono transition-colors duration-300`}
          disabled={loading}
        >
          {loading ? 'RUNNING...' : '[RE-RUN]'}
        </button>
      </div>
      <div className="p-6 font-mono text-sm space-y-4">
        {loading && !tip ? (
          <div className={`${style.prompt} animate-pulse`}>
            <span className="inline-block mr-2 opacity-80">$</span> 
            python3 -m brain.fetch_wisdom
            <div className="mt-2 text-white/50 italic">
              Loading insights from the cloud...
              <span className={`inline-block w-2 h-4 ml-1 align-middle cursor-blink ${style.cursor}`}></span>
            </div>
          </div>
        ) : (
          <>
            <div className={`${style.title} font-bold flex items-center gap-2`}>
              <span className="opacity-40">#</span> {tip?.title}
            </div>
            <div className={`${style.body} p-4 rounded-lg border border-white/5 overflow-x-auto transition-colors duration-500 group relative`}>
              <pre className={style.code}>
                <code>{tip?.code}</code>
              </pre>
            </div>
            <div className={`${style.explanation} leading-relaxed italic relative`}>
              <span className={`${style.prompt} mr-2 select-none inline-block animate-status-live`}>&gt;&gt;&gt;</span>
              {tip?.explanation}
              <span className={`inline-block w-2 h-4 ml-2 align-middle cursor-blink ${style.cursor} shadow-[0_0_5px_currentColor]`}></span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TerminalTip;
