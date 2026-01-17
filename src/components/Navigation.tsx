import { LayoutDashboard, Bell, MapPin, LogOut } from "lucide-react";
import { Button } from "./ui/button";

interface NavigationProps {
  activePage: string;
  onPageChange: (page: string) => void;
  onLogout: () => void;
  userName: string;
}

export function Navigation({ activePage, onPageChange, onLogout, userName }: NavigationProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "alerts", label: "Alerts", icon: Bell },
    { id: "analytics", label: "Hotspots & Analytics", icon: MapPin },
  ];

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1F3C88] rounded-lg flex items-center justify-center">
                <span className="text-white">HM</span>
              </div>
              <div>
                <h1 className="text-[#1F3C88]">HerMap</h1>
                <p className="text-xs text-gray-500">Command Center</p>
              </div>
            </div>
            <nav className="flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={activePage === item.id ? "default" : "ghost"}
                    onClick={() => onPageChange(item.id)}
                    className={
                      activePage === item.id
                        ? "bg-[#1F3C88] text-white hover:bg-[#2d5ac9]"
                        : "text-gray-600 hover:text-[#1F3C88]"
                    }
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-900">Welcome, {userName}</p>
              <p className="text-xs text-gray-500">Inspector, Maharashtra Police</p>
            </div>
            <Button
              variant="outline"
              onClick={onLogout}
              className="text-gray-600 hover:text-red-600 hover:border-red-600"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
