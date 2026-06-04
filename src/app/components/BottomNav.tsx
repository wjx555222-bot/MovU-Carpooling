import { useNavigate, useLocation } from 'react-router';
import { Home, ShoppingBag, MessageSquare, History, User } from 'lucide-react';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/search', icon: ShoppingBag, label: 'Order' },
    { path: '/messages', icon: MessageSquare, label: 'Message' },
    { path: '/history', icon: History, label: 'History' },
    { path: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 h-20 flex items-center justify-around px-4">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 py-2 px-3"
          >
            <Icon
              className={`w-6 h-6 ${
                isActive ? 'text-blue-600' : 'text-gray-400'
              }`}
            />
            <span
              className={`text-xs ${
                isActive ? 'text-blue-600 font-medium' : 'text-gray-500'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
