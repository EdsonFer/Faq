'use client';

import { useRouter } from 'next/navigation';
import FaqDrawerList from './components/FaqDrawerList';
import FaqDrawerContent from './components/FaqDrawerContent';

export default function Home() {
  const router = useRouter();

  const openDrawer = () => {
    const params = new URLSearchParams();
    params.set('drawer', 'list');
    router.push(`/?${params.toString()}`);
  };

  return (
    <>
      <FaqDrawerList />
      <FaqDrawerContent />
      <main className="flex items-center justify-center w-full">
        <div className="text-center space-y-6">
          <h1 className="text-2xl font-bold">Bem-vindo ao FAQ</h1>
          <button
            onClick={openDrawer}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Abrir FAQ
          </button>
        </div>
      </main>
    </>
  );
}
