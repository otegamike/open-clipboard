import React from 'react';
import { Link } from 'react-router-dom';
import { Clipboard } from 'lucide-react';
import './NavBar.css';

export const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__container">
        <Link to="/" className="navbar__logo">
          <Clipboard className="navbar__logo-icon" size={24} />
          <span>Open Clipboard</span>
        </Link>
        <div className="navbar__actions">
          <Link to="/create" className="navbar__create-link">
            Create New
          </Link>
        </div>
      </div>
    </nav>
  );
};
