// CareSense Mirror - Main Layout
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Home,
  PlusCircle,
  ClipboardList,
  Clock,
  BookOpen,
  Lightbulb,
  Heart,
  AlertTriangle,
  MessageSquare,
  FileText,
  User,
  Settings,
  Calendar
} from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/new-observation', icon: PlusCircle, label: 'New Observation' },
  { path: '/care-event', icon: ClipboardList, label: 'Care Event' },
  { path: '/timeline', icon: Clock, label: 'Timeline' },
  { path: '/signals', icon: BookOpen, label: 'Signals' },
  { path: '/patterns', icon: Lightbulb, label: 'Patterns' },
  { path: '/comfort-plans', icon: Heart, label: 'Comfort Plans' },
  { path: '/red-flags', icon: AlertTriangle, label: 'Red Flags' },
  { path: '/notes', icon: MessageSquare, label: 'Notes' },
  { path: '/handoff', icon: FileText, label: 'Handoff' },
  { path: '/profile', icon: User, label: 'Profile' },
  { path: '/settings', icon: Settings, label: 'Settings' }
];

const Layout = () => {
  const { settings, profile } = useApp();
  const location = useLocation();

  const isDark = settings.dark_mode;
  const isHighContrast = settings.high_contrast;

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'} ${isHighContrast ? 'high-contrast' : ''}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border-b`}>
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${isDark ? 'bg-teal-600' : 'bg-teal-500'} flex items-center justify-center`}>
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg">CareSense Mirror</h1>
              {profile && (
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {profile.name}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className={`w-5 h-5 ${isDark ? 'text-slate-400' : 'text-slate-400'}`} />
            <span className="text-sm font-medium">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className={`fixed bottom-0 left-0 right-0 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border-t`}>
        <div className="flex overflow-x-auto scrollbar-hide px-2 py-2 gap-1 justify-start lg:justify-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl min-w-[64px] transition-colors ${
                  isActive
                    ? isDark
                      ? 'bg-teal-600 text-white'
                      : 'bg-teal-500 text-white'
                    : isDark
                      ? 'text-slate-400 hover:bg-slate-700'
                      : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium whitespace-nowrap">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;