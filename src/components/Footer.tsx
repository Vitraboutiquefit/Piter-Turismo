import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-2">
            <img
              src="https://i.ibb.co/FbnpVXH6/Logo-da-empresa-1.webp"
              alt="Piter Turismo - Agência de Viagens"
              className="h-12 w-auto mb-6 brightness-0 invert"
              loading="lazy"
            />
            <p className="text-gray-400 text-lg mb-6 max-w-md">
              Fazer turismo onde sua viagem começa do jeito certo.
            </p>
            <p className="text-gray-400">
              Transformando viagens em experiências inesquecíveis desde o primeiro contato.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#hero" className="text-gray-400 hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#destinos" className="text-gray-400 hover:text-white transition-colors">
                  Destinos
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="text-gray-400 hover:text-white transition-colors">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-gray-400 hover:text-white transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#contato" className="text-gray-400 hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-[#005fb9] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm mb-1">WhatsApp</p>
                  <a
                    href="https://wa.me/5581997304469"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#005fb9] transition-colors"
                  >
                    (81) 99730-4469
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={20} className="text-[#005fb9] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm mb-1">E-mail</p>
                  <a
                    href="mailto:piterturismoagencia@gmail.com"
                    className="text-white hover:text-[#005fb9] transition-colors"
                  >
                    piterturismoagencia@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#005fb9] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm mb-1">Localização</p>
                  <p className="text-white">
                    Rua José Duarte dos Santos, Nº 110<br />
                    São Lourenço da Mata - PE
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              {new Date().getFullYear()} Piter Turismo. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm text-center md:text-right">
              Desenvolvido com dedicação para oferecer as melhores experiências em viagens
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
