import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  currentPage: 'home' | 'menu' | 'about' | 'vacature' | 'contact';
  setCurrentPage: (page: 'home' | 'menu' | 'about' | 'vacature' | 'contact') => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setCurrentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        // Scrolling up or at the top
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);

    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  const menuItems = [
    { key: 'home', label: 'Home' },
    { key: 'menu', label: 'Menu' },
    { key: 'about', label: 'Over ons' },
    { key: 'vacature', label: 'Vacatures' },
    { key: 'contact', label: 'Contact' },
  ];

  return (
    <nav className={`bg-black border-b border-gray-800 sticky top-0 z-50 transition-transform duration-300 ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-0">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <img 
              src="https://i.imgur.com/Tw0NwI9.png" 
              alt="Restaurant Berns" 
             className="h-20 sm:h-24 md:h-28 lg:h-32 w-auto mr-2 sm:mr-3"
            />
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 2xl:space-x-12">
            {menuItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setCurrentPage(item.key as any)}
                className={`py-2 px-1 transition-all duration-200 text-xs xl:text-sm 2xl:text-base font-light ${
                  currentPage === item.key 
                    ? 'text-[#bc9c22] border-b-2 border-[#bc9c22]' 
                    : 'text-white hover:text-[#bc9c22]'
                } font-breul`}
              >
                {item.label}
              </button>
            ))}
            <div className="text-center">
              <a href="tel:0158870079" className="border border-[#bc9c22] text-[#bc9c22] hover:bg-[#bc9c22] hover:text-black px-3 xl:px-4 py-1 xl:py-2 text-xs xl:text-sm font-normal hover:font-medium transition-all duration-200 tracking-wide block mb-1 font-breul">
                Reserveren
              </a>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#bc9c22] transition-colors duration-200"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-800 py-4">
            <div className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    setCurrentPage(item.key as any);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`py-3 px-4 text-left transition-all duration-200 text-base ${
                    currentPage === item.key 
                      ? 'text-[#bc9c22] border-l-4 border-[#bc9c22] bg-gray-900' 
                      : 'text-white hover:text-[#bc9c22] hover:bg-gray-900'
                  } font-breul`}
                >
                  {item.label}
                </button>
              ))}
              <div className="px-4 pt-2">
                <div className="text-center">
                  <a href="tel:0158870079" className="w-full border-2 border-[#bc9c22] text-[#bc9c22] hover:bg-[#bc9c22] hover:text-black px-4 py-2 text-sm font-normal hover:font-medium transition-all duration-200 tracking-wide mb-2 block font-breul">
                    Reserveren
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;