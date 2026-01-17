import { LayoutDashboard, Calendar, ListChecks, Code2, User } from 'lucide-react';
import { Theme } from '../App';

type SidebarProps = {
  currentView: 'dashboard' | 'timetable' | 'tasks' | 'coding' | 'profile';
  onNavigate: (view: 'dashboard' | 'timetable' | 'tasks' | 'coding' | 'profile') => void;
  theme: Theme;
};

export function Sidebar({ currentView, onNavigate, theme }: SidebarProps) {
  const isDark = theme === 'dark';
  const navItems = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'timetable' as const, label: 'Timetable', icon: Calendar },
    { id: 'tasks' as const, label: 'Tasks', icon: ListChecks },
    { id: 'coding' as const, label: 'Coding', icon: Code2 },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ];

  return (
    <aside className={`hidden md:block w-56 ${isDark ? 'bg-[#0D1117] border-gray-800' : 'bg-white border-gray-200'} border-r flex-shrink-0`}>
      <nav className="p-3 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium transition-colors border-l-2 ${
                isActive
                  ? isDark 
                    ? 'bg-[#1F6FEB]/10 text-[#00D9FF] border-[#00D9FF]'
                    : 'bg-blue-50 text-blue-600 border-blue-600'
                  : isDark
                    ? 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-300 border-transparent'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 border-transparent'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}