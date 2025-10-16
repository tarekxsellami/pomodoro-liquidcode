import { Pause, Play, RotateCcw, Settings } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

export default function App() {
  const [mode, setMode] = useState('pomodoro');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState({
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15
  });
  
  const intervalRef = useRef(null);

  const modes = {
    pomodoro: { label: 'Pomodoro', duration: settings.pomodoro * 60 },
    shortBreak: { label: 'Short Break', duration: settings.shortBreak * 60 },
    longBreak: { label: 'Long Break', duration: settings.longBreak * 60 }
  };

  useEffect(() => {
    setTimeLeft(modes[mode].duration);
  }, [mode, settings]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(modes[mode].duration);
  };

  const changeMode = (newMode) => {
    setMode(newMode);
    setIsRunning(false);
  };

  const handleSettingsChange = (field, value) => {
    const numValue = parseInt(value) || 0;
    setSettings(prev => ({
      ...prev,
      [field]: numValue
    }));
  };

  const progress = ((modes[mode].duration - timeLeft) / modes[mode].duration) * 100;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-900  flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-gradient-to-br from-gray-700 to-gray-900 rounded-3xl shadow-2xl border border-gray-700/50 p-8 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-orange-400 bg-clip-text text-transparent">Pomodoro</h1>
            <button
              onClick={() => setShowSettings(true)}
              className="p-3 hover:bg-gray-700/50 rounded-xl transition-all shadow-lg hover:shadow-orange-500/20"
            >
              <Settings className="w-6 h-6 text-orange-300" />
            </button>
          </div>

          <div className="flex gap-3 mb-10">
            {Object.keys(modes).map((m) => (
              <button
                key={m}
                onClick={() => changeMode(m)}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                  mode === m
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-xl shadow-orange-500/20'
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700 shadow-lg'
                }`}
              >
                {modes[m].label.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="flex justify-center mb-10">
            <div className="relative w-80 h-80 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-full blur-3xl"></div>
              <div className="relative w-72 h-72 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full shadow-2xl shadow-orange-500/30 flex items-center justify-center">
                <svg className="absolute w-full h-full transform -rotate-90">
                  <circle
                    cx="144"
                    cy="144"
                    r="120"
                    stroke="#374151"
                    strokeWidth="10"
                    fill="none"
                  />
                  <circle
                    cx="144"
                    cy="144"
                    r="120"
                    stroke="url(#gradient)"
                    strokeWidth="10"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF5C00" />
                      <stop offset="50%" stopColor="#FF5C00" />
                      <stop offset="100%" stopColor="#FF5C00" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="text-7xl font-bold bg-gradient-to-br from-white to-gray-300 bg-clip-text text-transparent drop-shadow-lg">
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={toggleTimer}
              className="px-10 py-5 bg-gradient-to-r from-orange-500 via-orange-500 to-orange-500 text-white rounded-2xl font-bold shadow-2xl shadow-orange-500/50 hover:shadow-orange-500/70 transition-all transform hover:scale-110 active:scale-95"
            >
              {isRunning ? (
                <Pause className="w-7 h-7" />
              ) : (
                <Play className="w-7 h-7" />
              )}
            </button>
            <button
              onClick={resetTimer}
              className="px-10 py-5 bg-gray-700/80 text-gray-200 rounded-2xl font-bold shadow-2xl shadow-gray-900/50 hover:bg-gray-600 hover:shadow-gray-800/70 transition-all transform hover:scale-110 active:scale-95"
            >
              <RotateCcw className="w-7 h-7" />
            </button>
          </div>
        </div>
      </div>

      {showSettings && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 w-full max-w-md shadow-2xl border border-gray-700/50">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-orange-400 bg-clip-text text-transparent mb-8">Settings</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-orange-300 mb-3">
                  Pomodoro (minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.pomodoro}
                  onChange={(e) => handleSettingsChange('pomodoro', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-lg transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-orange-300 mb-3">
                  Short Break (minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.shortBreak}
                  onChange={(e) => handleSettingsChange('shortBreak', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-lg transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-orange-300 mb-3">
                  Long Break (minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={settings.longBreak}
                  onChange={(e) => handleSettingsChange('longBreak', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-lg transition-all"
                />
              </div>
            </div>

            <button
              onClick={() => setShowSettings(false)}
              className="w-full mt-8 px-6 py-4 bg-gradient-to-r from-orange-500 via-orange-500 to-orange-500 text-white rounded-xl font-bold shadow-2xl shadow-orange-500/50 hover:shadow-orange-500/70 transition-all transform hover:scale-105 active:scale-95"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}