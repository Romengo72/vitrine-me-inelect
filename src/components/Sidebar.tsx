import { useState } from 'react';
import { Box, Menu, X } from 'lucide-react';
import { IconMapper } from './IconMapper';
import { NAV_ITEMS, NAV_BOTTOM_ITEMS } from '@/data/dashboardData';

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarClasses = collapsed ? 'w-20' : 'w-[260px]';

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 rounded-lg bg-[#1e293b] border border-[#334155] flex items-center justify-center text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#334155] transition-all duration-150"
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-screen bg-[#0f172a] border-r border-[#334155] z-40
          flex flex-col transition-all duration-400 ease-out
          ${sidebarClasses}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-16 border-b border-[#334155]">
          <div className="w-8 h-8 rounded-lg bg-[#3b82f6] flex items-center justify-center flex-shrink-0">
            <Box size={18} className="text-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-lg font-bold text-[#f1f5f9] leading-tight tracking-tight">
                shophub
              </span>
              <span className="text-[10px] font-medium text-[#64748b] uppercase tracking-[0.12em]">
                admin dashboard
              </span>
            </div>
          )}
        </div>

        {/* Main nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              className={`
                w-full flex items-center gap-3 px-3 h-10 rounded-lg text-sm font-medium
                transition-all duration-150 border-l-[3px]
                ${
                  item.active
                    ? 'bg-[#1e293b] text-[#f1f5f9] border-[#3b82f6]'
                    : 'text-[#64748b] border-transparent hover:bg-[#1e293b]/50 hover:text-[#94a3b8]'
                }
              `}
            >
              <IconMapper
                icon={item.icon}
                size={18}
                strokeWidth={1.5}
                className="flex-shrink-0"
              />
              {!collapsed && <span>{item.label}</span>}
            </button>
          ))}

          {/* Separator */}
          <div className="my-4 border-t border-[#334155]" />

          {/* Bottom nav */}
          {NAV_BOTTOM_ITEMS.map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 px-3 h-10 rounded-lg text-sm font-medium text-[#64748b] border-l-[3px] border-transparent hover:bg-[#1e293b]/50 hover:text-[#94a3b8] transition-all duration-150"
            >
              <IconMapper
                icon={item.icon}
                size={18}
                strokeWidth={1.5}
                className="flex-shrink-0"
              />
              {!collapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Collapse toggle (desktop only) */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex items-center justify-center h-10 mx-3 mb-4 rounded-lg text-[#64748b] hover:text-[#94a3b8] hover:bg-[#1e293b]/50 transition-all duration-150 border border-[#334155]"
        >
          {collapsed ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          )}
        </button>
      </aside>
    </>
  );
}
