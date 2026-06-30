import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Bell, Sparkles, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/clients', icon: Users, label: 'Clients' },
  { to: '/reminders', icon: Bell, label: 'Reminders' },
  { to: '/ai-summary', icon: Sparkles, label: 'AI Summary', beta: true },
];

export default function Sidebar({ onClose }) {
  const { logout } = useApp();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <aside className="flex flex-col h-full bg-primary w-60 min-w-[240px]">
      {/* Logo */}
      <div className="px-6 pt-7 pb-6 border-b border-white/10">
        <div className="font-serif text-accent text-xl font-bold leading-tight">Kapoor & Co.</div>
        <div className="text-white/50 text-xs mt-0.5 tracking-wide">CA Practice Portal</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label, beta }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative
              ${isActive
                ? 'text-accent bg-white/10 border-l-2 border-accent pl-[10px]'
                : 'text-white/70 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon size={18} className="shrink-0" />
            <span>{label}</span>
            {beta && (
              <span className="ml-auto text-[10px] font-bold bg-accent/20 text-accent border border-accent/40 rounded px-1.5 py-0.5">
                Beta
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-accent/20 text-accent text-xs font-bold flex items-center justify-center shrink-0">
            RK
          </div>
          <div className="min-w-0">
            <div className="text-white text-sm font-semibold truncate">CA Rajesh Kapoor</div>
            <div className="text-white/40 text-xs truncate">ca@rskapoor.in</div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 text-sm transition-colors"
        >
          <LogOut size={15} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
