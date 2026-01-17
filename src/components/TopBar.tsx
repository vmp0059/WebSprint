import { Terminal, User, Eye, EyeOff, Sun, Moon } from 'lucide-react';
import { Theme } from '../App';

type TopBarProps = {
  currentView: string;
  systemStatus: { status: string; color: string };
  focusMode: boolean;
  onToggleFocus: () => void;
  theme: Theme;
  onToggleTheme: () => void;
};

export function TopBar({ currentView, systemStatus, focusMode, onToggleFocus, theme, onToggleTheme }: TopBarProps) {
  const isDark = theme === 'dark';
  
  return (
    <div className={`h-12 ${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border-b flex items-center justify-between px-4 flex-shrink-0`}>
      <div className="flex items-center gap-3">
        <Terminal className={`w-4 h-4 ${isDark ? 'text-[#00D9FF]' : 'text-blue-600'}`} />
        <span className={`font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-900'}`}>
          eng-dashboard <span className={isDark ? 'text-[#00D9FF]' : 'text-blue-600'}>--{currentView}</span>
        </span>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className={`flex items-center gap-2 px-3 py-1 text-xs font-mono ${
            isDark 
              ? 'text-gray-400 hover:text-gray-300 border border-gray-800 hover:border-gray-700' 
              : 'text-gray-600 hover:text-gray-900 border border-gray-300 hover:border-gray-400'
          } transition-colors`}
          title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
        >
          {isDark ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
          <span>{isDark ? 'LIGHT' : 'DARK'}</span>
        </button>

        {/* Focus Mode Toggle */}
        <button
          onClick={onToggleFocus}
          className={`hidden md:flex items-center gap-2 px-3 py-1 text-xs font-mono ${
            isDark 
              ? 'text-gray-400 hover:text-gray-300 border border-gray-800 hover:border-gray-700' 
              : 'text-gray-600 hover:text-gray-900 border border-gray-300 hover:border-gray-400'
          } transition-colors`}
          title={focusMode ? 'Exit Focus Mode' : 'Enter Focus Mode'}
        >
          {focusMode ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
          <span>{focusMode ? 'FOCUS' : 'NORMAL'}</span>
        </button>

        {/* System Status */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
          <div 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: systemStatus.color }}
          ></div>
          <span style={{ color: systemStatus.color }}>
            {systemStatus.status}
          </span>
        </div>

        {/* Profile */}
        <div className={`w-6 h-6 ${isDark ? 'bg-gray-700' : 'bg-gray-300'} flex items-center justify-center`}>
          <User className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
        </div>
      </div>
    </div>
  );
}