import { ArrowRight, Award, Heart, Shield } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50" aria-labelledby="about-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://i.ibb.co/fVdyqZZC/1.webp"
              alt="Turistas aproveitando experiências de viagem com a Piter Turismo"
              className="rounded-2xl shadow-lg w-full h-64 object-cover"
              loading="lazy"
            />
            <img
              src="https://i.ibb.co/VpYhtTf7/2.webp"
              alt="Grupo de viajantes em excursão organizada pela Piter Turismo"
              className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
              loading="lazy"
            />
            <img
              src="https://i.ibb.co/pBqxyPzx/3.webp"
              alt="Praia paradisíaca no Nordeste brasileiro visitada em excursões"
              className="rounded-2xl shadow-lg w-full h-64 object-cover"
              loading="lazy"
            />
            <img
              src="https://i.ibb.co/KjXH9f0K/4.webp"
              alt="Destino turístico incrível no litoral nordestino"
              className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
              loading="lazy"
            />
          </div>

          <div className="space-y-6">
            <h2 id="about-title" className="text-4xl lg:text-5xl font-bold text-gray-900">
              Sobre a <span className="text-[#005fb9]">Piter Turismo</span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              Viajar é mais do que sair de um lugar, é viver momentos únicos.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              A <strong className="text-[#005fb9]">Piter Turismo</strong> nasceu para transformar viagens em experiências marcantes, oferecendo conforto, segurança e um atendimento próximo e humano.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              Atendemos diversos destinos do Brasil, sempre com foco na sua tranquilidade e satisfação.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#005fb9] rounded-xl text-white mb-3">
                  <Shield size={24} />
                </div>
                <h4 className="font-semibold text-gray-900">Segurança</h4>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#005fb9] rounded-xl text-white mb-3">
                  <Heart size={24} />
                </div>
                <h4 className="font-semibold text-gray-900">Cuidado</h4>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#005fb9] rounded-xl text-white mb-3">
                  <Award size={24} />
                </div>
                <h4 className="font-semibold text-gray-900">Qualidade</h4>
              </div>
            </div>

            <a
              href="#destinos"
              className="inline-flex items-center gap-2 bg-[#005fb9] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#004a94] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Conhecer destinos
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
