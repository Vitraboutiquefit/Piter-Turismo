import { MapPin, MessageCircle, Plane } from 'lucide-react';

const steps = [
  {
    icon: MapPin,
    title: 'Escolha o destino',
    description: 'Navegue pelos nossos destinos e escolha o lugar perfeito para sua próxima aventura.',
  },
  {
    icon: MessageCircle,
    title: 'Fale com nossa equipe',
    description: 'Entre em contato pelo WhatsApp e receba atendimento personalizado e rápido.',
  },
  {
    icon: Plane,
    title: 'Viaje com tranquilidade',
    description: 'Aproveite sua viagem com todo conforto, segurança e suporte da Piter Turismo.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 bg-white" aria-labelledby="how-it-works-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="how-it-works-title" className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Como <span className="text-[#005fb9]">funciona</span>
          </h2>
          <p className="text-xl text-gray-600">
            Viajar com a Piter Turismo é simples e prático
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-blue-50 to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="absolute -top-6 left-8 bg-[#005fb9] text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                {index + 1}
              </div>

              <div className="mt-8 mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#005fb9] rounded-2xl text-white shadow-lg">
                  <step.icon size={32} />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
