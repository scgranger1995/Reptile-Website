import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavItem {
  to: string;
  icon: string;
  label: string;
}

const navItems: NavItem[] = [
  { to: '/admin', icon: 'dashboard', label: 'Dashboard' },
  { to: '/admin/species', icon: 'pets', label: 'Species' },
  { to: '/admin/care-guides', icon: 'menu_book', label: 'Care Guides' },
  { to: '/admin/diy-projects', icon: 'construction', label: 'DIY Projects' },
  { to: '/admin/pages', icon: 'web', label: 'Pages' },
];

const AdminSidebar: React.FC = () => {
  return (
    <aside className="w-64 min-h-screen bg-[#1C241D] border-r border-stone-800 flex flex-col">
      {/* Branding */}
      <div className="px-6 py-5 border-b border-stone-800">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-2xl">
            genetics
          </span>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">
              Reptile &amp; DIY
            </h1>
            <span className="inline-block mt-0.5 text-xs font-bold uppercase tracking-wider bg-primary/15 text-primary px-2 py-0.5 rounded">
              Admin
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/admin'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-stone-400 hover:text-white hover:bg-stone-800'
              }`
            }
          >
            <span className="material-symbols-outlined text-xl">
              {item.icon}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-stone-800">
        <p className="text-xs text-stone-500">Admin Panel v1.0</p>
      </div>
    </aside>
  );
};

export default AdminSidebar;
