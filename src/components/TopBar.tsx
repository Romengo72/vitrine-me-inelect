import { Search, Bell, Settings } from 'lucide-react';

export function TopBar() {
  return (
    <header
      className="flex items-center justify-between h-16 mb-6 opacity-0 animate-fadeIn"
      style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
    >
      <div>
        <h1 className="text-2xl font-semibold text-[#f1f5f9]">Dashboard</h1>
        <p className="text-sm text-[#64748b]">Welcome back, Admin</p>
      </div>

      <div className="flex items-center gap-3">
        <button className="w-9 h-9 rounded-full bg-[#1e293b] border border-[#334155] flex items-center justify-center text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#334155] transition-all duration-150">
          <Search size={16} />
        </button>

        <button className="relative w-9 h-9 rounded-full bg-[#1e293b] border border-[#334155] flex items-center justify-center text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#334155] transition-all duration-150">
          <Bell size={16} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-[#22c55e] rounded-full border-2 border-[#0f172a]" />
        </button>

        <button className="w-9 h-9 rounded-full bg-[#1e293b] border border-[#334155] flex items-center justify-center text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#334155] transition-all duration-150">
          <Settings size={16} />
        </button>

        <div className="w-9 h-9 rounded-full border-2 border-[#334155] bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center">
          <span className="text-xs font-semibold text-white">A</span>
        </div>
      </div>
    </header>
  );
}
