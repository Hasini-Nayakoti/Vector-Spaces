import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Box,
  Compass,
  GitBranch,
  Info,
  Layers,
  LayoutDashboard,
  Menu,
  MoveUpRight,
  Sigma,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROJECT_META } from '../data/modules';
import { healthApi } from '../services/api';

const ICON_MAP = {
  LayoutDashboard,
  Compass,
  MoveUpRight,
  Layers,
  GitBranch,
  Box,
  Info,
};

function SidebarLinks({ onNavigate }) {
  return (
    <nav className="space-y-1.5" aria-label="Primary Navigation">
      {NAV_ITEMS.map((item) => {
        const Icon = ICON_MAP[item.iconName] || Compass;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? 'border border-blue-500/35 bg-gradient-to-r from-blue-600/20 to-violet-600/15 text-white shadow-sm shadow-blue-950/40'
                  : 'border border-transparent text-slate-400 hover:border-slate-800 hover:bg-slate-900/80 hover:text-slate-100'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

export default function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState('checking');
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let active = true;
    healthApi
      .check()
      .then(() => {
        if (active) setApiStatus('online');
      })
      .catch(() => {
        if (active) setApiStatus('offline');
      });
    return () => {
      active = false;
    };
  }, []);

  const currentNav = NAV_ITEMS.find((item) => item.path === location.pathname);

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100">
      {/* Subtle ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
      </div>

      <div className="relative flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:w-68 lg:shrink-0 lg:flex-col border-r border-slate-800/90 bg-slate-950/90 backdrop-blur-md">
          <div className="flex items-center gap-3 border-b border-slate-800/80 px-5 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-md shadow-blue-950/50">
              <Sigma className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight text-white">
                {PROJECT_META.title}
              </p>
              <p className="truncate text-xs text-slate-400">Engg. Math • Module 2</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3.5 py-5">
            <SidebarLinks />
          </div>

          <div className="border-t border-slate-800/80 p-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Backend API</span>
                <span
                  className={`inline-flex items-center gap-1.5 font-medium ${
                    apiStatus === 'online'
                      ? 'text-emerald-400'
                      : apiStatus === 'offline'
                        ? 'text-rose-400'
                        : 'text-slate-400'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      apiStatus === 'online'
                        ? 'bg-emerald-400'
                        : apiStatus === 'offline'
                          ? 'bg-rose-400'
                          : 'bg-slate-500 animate-pulse'
                    }`}
                  />
                  {apiStatus === 'online'
                    ? 'Connected'
                    : apiStatus === 'offline'
                      ? 'Offline'
                      : 'Checking'}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile / Tablet Slide-over Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative z-10 flex h-full w-72 flex-col border-r border-slate-800 bg-slate-950 p-4 shadow-2xl">
              <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white">
                    <Sigma className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{PROJECT_META.title}</p>
                    <p className="text-xs text-slate-400">Module 2</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <SidebarLinks onNavigate={() => setMobileOpen(false)} />
              </div>
            </aside>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-[#070b14]/85 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:bg-slate-800 hover:text-white lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
                  {PROJECT_META.subject}
                </p>
                <p className="text-sm font-semibold text-slate-100">
                  {currentNav ? currentNav.label : PROJECT_META.title}
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              <span>{PROJECT_META.topic}</span>
            </div>
          </header>

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
