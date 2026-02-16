import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const navItems = [
  { label: 'Care Guides', to: '/care-guides' },
  { label: 'DIY Builds', to: '/diy-builds' },
  { label: 'Species', to: '/species' },
  { label: 'Shop', to: '/shop' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-background-dark">
            <span className="material-symbols-outlined">pets</span>
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">Tiny Tails & Scales</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.label} to={item.to} className="text-sm font-medium text-slate-600 hover:text-primary dark:text-stone-300 dark:hover:text-primary transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/login" className="hidden sm:flex h-9 items-center justify-center rounded-lg border border-stone-200 bg-white px-4 text-sm font-medium text-slate-900 hover:bg-stone-50 dark:border-stone-700 dark:bg-forest-green dark:text-white dark:hover:bg-[#254128] transition-colors">
            Login
          </Link>
          <Link to="/subscribe" className="h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-background-dark hover:bg-green-400 transition-colors shadow-[0_0_15px_rgba(23,207,38,0.3)] hidden sm:flex">
            Subscribe
          </Link>
          <button
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 dark:border-stone-700 text-slate-600 dark:text-stone-300"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-background-dark">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-slate-600 hover:text-primary dark:text-stone-300 dark:hover:text-primary transition-colors py-2 px-2 rounded-lg hover:bg-stone-50 dark:hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <hr className="my-2 border-stone-200 dark:border-stone-800" />
            <Link to="/login" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-600 dark:text-stone-300 py-2 px-2 rounded-lg hover:bg-stone-50 dark:hover:bg-white/5">
              Login
            </Link>
            <Link to="/subscribe" onClick={() => setMobileOpen(false)} className="text-sm font-bold text-primary py-2 px-2 rounded-lg hover:bg-stone-50 dark:hover:bg-white/5">
              Subscribe
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
