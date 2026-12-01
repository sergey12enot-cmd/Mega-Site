import React, { useState, useEffect } from 'react';
import { useModalStore } from '../../app/stores/useModalStore';
import MobileMenu from './mobile-menu';

const NAV_ITEMS = [
  { label: 'О нас', page: 'about' },
  { label: 'Товары', page: 'products' },
  { label: 'Кейсы', page: 'cases' },
  { label: 'Контакты', page: 'contacts' },
];

function Header({ onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openModal = useModalStore((state) => state.openModal);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  const headerClass = [
    'fixed inset-x-0 top-0 z-[1000] flex h-[70px] items-center justify-between',
    'px-4 transition-colors duration-300 md:px-[30px]',
    isScrolled || isMenuOpen ? 'bg-black text-white' : 'bg-white text-black',
  ].join(' ');

  const handleNavClick = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <header className={headerClass}>
        <button
          className="cursor-pointer text-[17px] font-bold md:text-xl"
          onClick={() => handleNavClick('home')}
        >
          Мега сайт
        </button>

        <ul className="hidden list-none gap-[25px] md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.page}>
              <button
                className="cursor-pointer text-[15px] hover:opacity-70 transition-opacity"
                onClick={() => handleNavClick(item.page)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            className="cursor-pointer rounded-[20px] bg-brand px-2.5 py-1.5 text-xs text-white sm:px-3.5 sm:py-2 sm:text-[13px] md:px-5 md:py-2.5 md:text-[15px]"
            onClick={openModal}
          >
            Связаться
          </button>
          <button
            className="cursor-pointer text-[28px] md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Открыть меню"
            aria-expanded={isMenuOpen}
          >
            ☰
          </button>
        </div>
      </header>

      <MobileMenu isOpen={isMenuOpen} onNavigate={handleNavClick} />
    </>
  );
}

export default Header;