import { useState } from 'react';
import { Header } from '../widgets/header';
import { HomePage } from '../pages/home';
import { ProductsPage } from '../pages/products'; 
import ModalMenu from '../shared/ModalMenu';
import { useModalStore } from './stores/useModalStore';

function App() {
  const [page, setPage] = useState('home'); 

  const isModalOpen = useModalStore((state) => state.isModalOpen);
  const closeModal = useModalStore((state) => state.closeModal);

  return (
    <>
      <Header onNavigate={setPage} />

      <main className="pt-[80px]">
        {page === 'home' && <HomePage />}
        {page === 'products' && <ProductsPage />}
      </main>

      <ModalMenu isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}

export default App;