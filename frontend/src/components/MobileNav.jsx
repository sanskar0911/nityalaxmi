import React from 'react';
import { Link } from 'react-router-dom';
export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t p-2 flex justify-around md:hidden">
      <Link to="/">Home</Link>
      <Link to="/transactions">Transactions</Link>
      <Link to="/add">+</Link>
      <Link to="/budgets">Goals</Link>
      <Link to="/settings">Profile</Link>
    </nav>
  );
}
