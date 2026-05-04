import React from 'react';
import { NavLink } from 'react-router-dom';
const links = [
  { to: '/', label: 'Home' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/budgets', label: 'Budgets' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/investments', label: 'Investments' },
  { to: '/india', label: 'India Services' },
  { to: '/business', label: 'Business Mode' },
  { to: '/family', label: 'Family' },
  { to: '/settings', label: 'Settings' }
];

function doLogout() {
  localStorage.removeItem('nityalxmi_account');
  localStorage.removeItem('nityalxmi_logged_in');
  try { localStorage.removeItem('nityalxmi_token'); } catch(e){}
  window.location.href = '/login';
}

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-4 hidden md:flex md:flex-col">
      <div className="mb-6">
        <img src="/src/assets/logo/logo-full.svg" className="w-full" alt="full logo"/>
      </div>
      <nav className="flex-1 flex flex-col gap-2">
        {links.map(l => (
          <NavLink key={l.to} to={l.to} className={({isActive})=>`p-2 rounded ${isActive ? 'bg-blue-50 font-semibold' : 'text-gray-700'}`}>
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-4">
        <button onClick={doLogout} className="w-full px-3 py-2 bg-red-500 text-white rounded">Logout</button>
      </div>
    </aside>
  );
}
