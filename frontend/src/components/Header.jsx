import React from 'react';
export default function Header({title}) {
  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-sm">
      <div className="flex items-center gap-3">
        <img src="/src/assets/logo/logo-icon.svg" className="w-10 h-10" alt="logo" />
        <div>
          <div className="text-lg font-semibold">{title || 'NITYALXMI'}</div>
          <div className="text-xs text-gray-500">Personal financial assistant</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="px-3 py-1 rounded-md bg-primary text-white">Upgrade</button>
      </div>
    </header>
  );
}
