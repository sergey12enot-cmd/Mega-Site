import React from 'react';

function MobileMenu({ isOpen, onNavigate }) {
  if (!isOpen) return null;

  const NAV_ITEMS = [
    { label: 'О нас', page: 'about' },
    { label: 'Товары', page: 'products' },
    { label: 'Кейсы', page: 'cases' },
    { label: 'Контакты', page: 'contacts' },
  ];

  return (
    <div className="fixed inset-x-0 top-[70px] z-[999] bg-black p-5 md:hidden">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.page}
          className="block w-full cursor-pointer py-2.5 text-left text-lg text-white hover:opacity-70"
          onClick={() => onNavigate(item.page)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default MobileMenu;