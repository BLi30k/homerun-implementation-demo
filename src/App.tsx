import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { StylesPage } from './components/StylesPage';
import { MessagesPage } from './components/MessagesPage';
import { RosterPage } from './components/RosterPage';
import './styles/globals.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'styles':
        return <StylesPage />;
      case 'messages':
        return <MessagesPage />;
      case 'roster':
        return <RosterPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-off-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
}
