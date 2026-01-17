import { LayoutDashboard, Calendar, ListChecks, Code2, User } from 'lucide-react';
import { Theme } from '../App';

type MobileNavProps = {
  currentView: 'dashboard' | 'timetable' | 'tasks' | 'coding' | 'profile';
  onNavigate: (view: 'dashboard' | 'timetable' | 'tasks' | 'coding' | 'profile') => void;
  theme: Theme;
};

export function MobileNav({ currentView, onNavigate, theme }: MobileNavProps) {
  const isDark = theme === 'dark';
  const navItems = [
    { id: 'dashboard' as const, label: 'dash', icon: LayoutDashboard },
    { id: 'timetable' as const, label: 'time', icon: Calendar },
    { id: 'tasks' as const, label: 'task', icon: ListChecks },
    { id: 'coding' as const, label: 'code', icon: Code2 },
    { id: 'profile' as const, label: 'prof', icon: User },
  ];

  return (
    <nav className={`md:hidden ${isDark ? 'bg-[#161B22] border-gray-800' : 'bg-white border-gray-200'} border-t flex-shrink-0`}>
      <div className="grid grid-cols-5">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 py-3 transition-colors ${
                isActive
                  ? isDark 
                    ? 'text-[#00D9FF] bg-[#00D9FF]/5'
                    : 'text-blue-600 bg-blue-50'
                  : isDark
                    ? 'text-gray-500'
                    : 'text-gray-600'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-mono uppercase">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
