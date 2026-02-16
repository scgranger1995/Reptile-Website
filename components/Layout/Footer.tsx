import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-background-dark pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-background-dark">
                <span className="material-symbols-outlined">pets</span>
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">Tiny Tails & Scales</span>
            </Link>
            <p className="max-w-xs text-sm text-slate-600 dark:text-stone-400 mb-6">
              Empowering keepers with knowledge and blueprints for better reptile welfare.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com/tinytailsandscales" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-slate-400 hover:text-primary transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </a>
              <a href="https://instagram.com/tinytailsandscales" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-slate-400 hover:text-primary transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">Care Guides</h3>
            <ul className="space-y-3">
              {[
                { label: 'Lizards', to: '/care-guides/lizards' },
                { label: 'Snakes', to: '/care-guides/snakes' },
                { label: 'Amphibians', to: '/care-guides/amphibians' },
                { label: 'Invertebrates', to: '/care-guides/invertebrates' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-slate-600 hover:text-primary dark:text-stone-400 dark:hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">DIY Corner</h3>
            <ul className="space-y-3">
              {[
                { label: 'Wood Enclosures', to: '/diy-builds/wood-enclosures' },
                { label: 'PVC Builds', to: '/diy-builds/pvc-builds' },
                { label: 'Backgrounds', to: '/diy-builds/backgrounds' },
                { label: 'Electronics', to: '/diy-builds/electronics' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-slate-600 hover:text-primary dark:text-stone-400 dark:hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {[
                { label: 'About', to: '/about' },
                { label: 'Contact', to: '/contact' },
                { label: 'Terms', to: '/terms' },
                { label: 'Privacy', to: '/privacy' },
              ].map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-slate-600 hover:text-primary dark:text-stone-400 dark:hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-stone-200 dark:border-stone-800 pt-8 text-center text-sm text-slate-500 dark:text-stone-500">
          &copy; {new Date().getFullYear()} Tiny Tails and Scales. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
