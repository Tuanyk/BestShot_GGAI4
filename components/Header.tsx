
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  theme: string;
  toggleTheme: () => void;
}

const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const AppStoreIcon: React.FC = () => (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M18.66,9.58c0-1.23-1.09-2.2-2.4-2.2c-0.3,0-0.59,0.06-0.85,0.16c-0.45-1.12-1.57-1.93-2.9-1.93 c-1.07,0-2.02,0.54-2.56,1.36c-0.34-0.08-0.69-0.12-1.06-0.12c-1.7,0-3.09,1.26-3.09,2.83c0,0.08,0,0.16,0.01,0.24 c-1.48,0.22-2.58,1.48-2.58,2.96c0,1.64,1.33,2.97,2.97,2.97h11.74c1.61,0,2.92-1.31,2.92-2.92 C21.25,10.96,20.1,9.78,18.66,9.58z M12,2.88c0.75-0.7,1.83-0.88,2.71-0.42c0.9,0.47,1.44,1.4,1.44,2.44 c0,0.08,0,0.16-0.01,0.24c-0.21,1.5-1.63,2.69-3.26,2.69c-0.55,0-1.08-0.14-1.54-0.39C10.6,6.3,10.02,4.8,10.15,3.29 C10.16,3.13,10.18,2.98,10.2,2.83C10.74,2.97,11.36,2.98,12,2.88z"/></svg>
);

const GooglePlayIcon: React.FC = () => (
    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M7.6,18.82,15.1,12,7.6,5.18,7.6,18.82ZM4,2,18.4,10.55a2.59,2.59,0,0,1,0,2.9L4,22V2Z"/></svg>
);


const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How it Works', href: '#how-it-works' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-[#1C1C1E]/80 backdrop-blur-sm shadow-md h-16' : 'h-20'}`}>
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center">
            <a href="#" className="font-display font-bold text-2xl text-[#0F3D2E] dark:text-white">Best Shot</a>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-[#0F3D2E] dark:hover:text-white transition-colors">{link.name}</a>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
             <button onClick={toggleTheme} className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              {theme === 'dark' ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </button>
            <div className="hidden md:flex items-center space-x-2">
                <a href="#" className="flex items-center text-sm px-3 py-2 border rounded-md text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"><AppStoreIcon /> iOS</a>
                <a href="#" className="flex items-center text-sm px-3 py-2 border rounded-md text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"><GooglePlayIcon /> Android</a>
            </div>
            <a href="#cta" className="hidden lg:inline-block bg-[#0F3D2E] text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#2D7A4B] transition-colors">Download</a>
            <div className="md:hidden">
              <button onClick={() => setMenuOpen(!menuOpen)} className="text-gray-600 dark:text-gray-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-[#1C1C1E] py-4">
          {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={()=>setMenuOpen(false)} className="block text-center py-2 text-gray-600 dark:text-gray-300 hover:text-[#0F3D2E] dark:hover:text-white">{link.name}</a>
          ))}
          <div className="flex justify-center space-x-4 mt-4">
             <a href="#" className="flex items-center text-sm px-3 py-2 border rounded-md text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600"><AppStoreIcon /> iOS</a>
             <a href="#" className="flex items-center text-sm px-3 py-2 border rounded-md text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600"><GooglePlayIcon /> Android</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
