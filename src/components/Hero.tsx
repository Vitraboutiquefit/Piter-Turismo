import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="pt-40 pb-24 relative overflow-hidden" role="banner">
      <div className="absolute inset-0">
        <img
          src="https://i.ibb.co/Kzp8Dbhq/background-dessao-1.webp"
          alt="Paisagem paradisíaca de praia no Nordeste brasileiro"
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Viajar bem faz toda a{' '}
                <span className="bg-gradient-to-r from-[#005fb9] to-[#0099ff] bg-clip-text text-transparent">
                  diferença.
                </span>
              </h1>
            </div>

            <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed font-light max-w-lg">
              E com a <span className="font-semibold text-[#005fb9]">Piter Turismo</span>, cada destino se transforma em uma experiência inesquecível.
            </p>

            <p className="text-lg text-gray-500 leading-relaxed max-w-lg font-light">
              Conforto, segurança e atendimento de confiança para você viajar do jeito certo.
            </p>

            <div className="pt-6">
              <a
                href="https://wa.me/5581997304469"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#005fb9] text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-[#004a94] transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 active:scale-95"
              >
                Fale com a Piter Turismo
                <ArrowRight size={22} />
              </a>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://i.ibb.co/7x78tC0R/Imagem-sess-o-1.webp"
              alt="Pessoas viajando de avião rumo a destinos paradisíacos do Nordeste"
              className="w-full h-auto rounded-3xl"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
