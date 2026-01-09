
import React, { useState, useEffect } from 'react';
import { ThemeMode } from '../types';

interface ClockDisplayProps {
  theme: ThemeMode;
}

const ClockDisplay: React.FC<ClockDisplayProps> = ({ theme }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // High frequency update for smooth millisecond rendering
    const timer = setInterval(() => setTime(new Date()), 16);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return {
      hours: date.getHours().toString().padStart(2, '0'),
      minutes: date.getMinutes().toString().padStart(2, '0'),
      seconds: date.getSeconds().toString().padStart(2, '0'),
      milliseconds: date.getMilliseconds().toString().padStart(3, '0').slice(0, 2), // Two digits for cleaner look
      period: date.getHours() >= 12 ? 'PM' : 'AM',
      day: date.toLocaleDateString('en-US', { weekday: 'long' }),
      date: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };
  };

  const t = formatTime(time);

  const themeConfig = {
    [ThemeMode.DARK]: {
      label: 'text-blue-400',
      main: 'text-white',
      glow: 'drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]',
      sec: 'text-yellow-400',
      ms: 'text-yellow-400/60',
      period: 'text-slate-400',
      day: 'text-slate-200',
      sub: 'text-slate-400'
    },
    [ThemeMode.PYTHON]: {
      label: 'text-[#4b8bbe]',
      main: 'text-[#ffe873]',
      glow: 'drop-shadow-[0_0_15px_rgba(255,232,115,0.4)]',
      sec: 'text-[#4b8bbe]',
      ms: 'text-[#4b8bbe]/60',
      period: 'text-yellow-200/60',
      day: 'text-[#ffe873]/90',
      sub: 'text-blue-300/60'
    },
    [ThemeMode.CYBER]: {
      label: 'text-[#39ff14]',
      main: 'text-[#39ff14]',
      glow: 'drop-shadow-[0_0_20px_rgba(57,255,20,0.5)]',
      sec: 'text-[#39ff14]',
      ms: 'text-[#39ff14]/50',
      period: 'text-[#39ff14]/60',
      day: 'text-[#39ff14]',
      sub: 'text-[#39ff14]/60'
    }
  };

  const style = themeConfig[theme];

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-6 transition-all duration-500">
      <div className={`text-xs font-mono ${style.label} uppercase tracking-[0.4em] mb-2 font-bold`}>
        System.Runtime.Clock.Now()
      </div>
      
      <div className="flex items-baseline space-x-4">
        <div className={`text-8xl md:text-9xl font-mono font-bold tracking-tighter ${style.main} ${style.glow} transition-colors duration-500`}>
          {t.hours}<span className="cursor-blink">:</span>{t.minutes}
        </div>
        <div className="flex flex-col items-start min-w-[90px]">
          <div className="flex items-baseline space-x-1">
            <span className={`text-2xl md:text-4xl font-mono ${style.sec} font-bold transition-colors duration-500`}>
              {t.seconds}
            </span>
            <span className={`text-sm md:text-lg font-mono ${style.ms} font-medium transition-colors duration-500 cursor-blink`}>
              .{t.milliseconds}
            </span>
          </div>
          <span className={`text-lg font-mono ${style.period} transition-colors duration-500 font-medium`}>{t.period}</span>
        </div>
      </div>

      <div className="flex flex-col items-center space-y-1">
        <div className={`text-3xl md:text-4xl font-semibold tracking-tight ${style.day} transition-colors duration-500`}>
          {t.day}
        </div>
        <div className={`text-sm md:text-base font-mono tracking-wide ${style.sub} uppercase transition-colors duration-500`}>
          {t.date}
        </div>
      </div>
    </div>
  );
};

export default ClockDisplay;
