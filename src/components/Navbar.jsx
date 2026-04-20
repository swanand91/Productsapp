import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { BatteryCharging, Sun, Moon } from 'lucide-react';


const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial preference from local storage or OS
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      setIsDark(false);
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark ? 'dark' : 'light';
    setIsDark(!isDark);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <nav className="glass-panel sticky top-0 z-50 w-full px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <BatteryCharging className="text-amber-500 w-8 h-8" />
        <span className="font-bold text-xl tracking-tight text-slate-800 dark:text-white">Swan Seaside Tech</span>
      </div>
      
      <div className="flex items-center gap-6">
        <ul className="hidden md:flex items-center gap-6 font-medium">
          <li>
            <NavLink to="/" className={({ isActive }) => `transition-colors hover:text-amber-500 ${isActive ? 'text-amber-500 font-semibold' : 'text-slate-600 dark:text-slate-300'}`}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" className={({ isActive }) => `transition-colors hover:text-amber-500 ${isActive ? 'text-amber-500 font-semibold' : 'text-slate-600 dark:text-slate-300'}`}>
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => `transition-colors hover:text-amber-500 ${isActive ? 'text-amber-500 font-semibold' : 'text-slate-600 dark:text-slate-300'}`}>
              About Us
            </NavLink>
          </li>
        </ul>
        
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer" aria-label="Toggle Theme">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
