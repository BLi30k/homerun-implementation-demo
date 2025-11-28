import React from 'react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'styles', label: 'STYLES' },
    { id: 'messages', label: 'MESSAGES' },
    { id: 'roster', label: 'ROSTER' },
  ];

  return (
    <nav className="bg-penn-blue px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-rounded text-electric-mint">sports_baseball</span>
          <h2 className="text-white uppercase tracking-wide">Homerun</h2>
        </div>
        <div className="flex gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`uppercase tracking-wide transition-colors ${
                currentPage === item.id
                  ? 'text-electric-mint'
                  : 'text-white hover:text-electric-mint'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
