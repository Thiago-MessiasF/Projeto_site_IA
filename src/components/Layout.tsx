import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  backgroundColor: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, backgroundColor }) => {
  return (
    <div 
      className="min-h-screen transition-colors duration-300 font-sans selection:bg-blue-200"
      style={{ backgroundColor }}
    >
      <header className="py-12 text-center">
        <h1 className="text-5xl font-bold tracking-tighter text-blue-600 mb-2">
          button elements.ia
        </h1>
        <p className="text-blue-400 font-medium tracking-wide">
          Intelligent Frontend Element Generator
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 pb-20">
        {children}
      </main>

      <footer className="py-10 border-t border-black/5 text-center">
        <p className="text-sm text-gray-400">
          Clonado com ❤️ para fins de Vibecoding
        </p>
      </footer>
    </div>
  );
};
