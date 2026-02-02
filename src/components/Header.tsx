import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50" role="navigation" aria-label="Menu principal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <img
              src="https://i.ibb.co/FbnpVXH6/Logo-da-empresa-1.webp"
              alt="Piter Turismo - Agência de Viagens"
              className="h-12 w-auto"
              loading="eager"
            />
          </div>

          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium">
              Início
            </button>
            <button onClick={() => scrollToSection('destinos')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium">
              Destinos
            </button>
            <button onClick={() => scrollToSection('como-funciona')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium">
              Como Funciona
            </button>
            <button onClick={() => scrollToSection('sobre')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium">
              Sobre Nós
            </button>
            <button onClick={() => scrollToSection('contato')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium">
              Contato
            </button>
          </nav>

          <a
            href="https://wa.me/5581997304469"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block bg-[#005fb9] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#004a94] transition-all shadow-md hover:shadow-lg"
          >
            Falar no WhatsApp
          </a>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium text-left">
                Início
              </button>
              <button onClick={() => scrollToSection('destinos')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium text-left">
                Destinos
              </button>
              <button onClick={() => scrollToSection('como-funciona')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium text-left">
                Como Funciona
              </button>
              <button onClick={() => scrollToSection('sobre')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium text-left">
                Sobre Nós
              </button>
              <button onClick={() => scrollToSection('contato')} className="text-gray-700 hover:text-[#005fb9] transition-colors font-medium text-left">
                Contato
              </button>
              <a
                href="https://wa.me/5581997304469"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#005fb9] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#004a94] transition-all text-center"
              >
                Falar no WhatsApp
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
