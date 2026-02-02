import { MessageCircle, Plane, Users, Heart, RotateCw } from 'lucide-react';

export default function ContactForm() {
  const whatsappPhone = '5581997304469';

  const travelOptions = [
    {
      icon: Plane,
      title: 'Quero viajar por lazer',
      description: 'Praias, resorts, excursões e descanso',
      message: 'Olá! Tenho interesse em uma viagem de lazer e gostaria de receber opções.',
    },
    {
      icon: Users,
      title: 'Viagem em família',
      description: 'Pacotes seguros e bem planejados',
      message: 'Olá! Tenho interesse em uma viagem em família e gostaria de receber opções.',
    },
    {
      icon: Heart,
      title: 'Viagem a dois',
      description: 'Experiências românticas e especiais',
      message: 'Olá! Tenho interesse em uma viagem a dois e gostaria de receber opções.',
    },
    {
      icon: RotateCw,
      title: 'Excursões bate-volta',
      description: 'Viagens organizadas saindo da sua cidade',
      message: 'Olá! Tenho interesse em excursões bate-volta e gostaria de receber opções.',
    },
  ];

  const handleCardClick = (message: string) => {
    const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleMainCTA = () => {
    const message = 'Olá! Gostaria de falar com um consultor sobre minhas opções de viagem.';
    const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50" aria-labelledby="contact-title">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="contact-title" className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Planeje sua viagem agora<span className="text-[#005fb9]">, sem complicação</span> ✈️
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Fale direto com nossa equipe no WhatsApp e receba opções de viagens que cabem no seu tempo e no seu bolso.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {travelOptions.map((option, index) => {
            const IconComponent = option.icon;
            return (
              <button
                key={index}
                onClick={() => handleCardClick(option.message)}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-[#005fb9]/30 group text-left"
              >
                <div className="mb-6 flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-[#005fb9] to-[#0099ff] group-hover:scale-110 transition-transform duration-300">
                  <IconComponent size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#005fb9] transition-colors">
                  {option.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={handleMainCTA}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#005fb9] to-[#0099ff] text-white px-12 py-5 rounded-full text-lg font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl mb-6"
          >
            <MessageCircle size={24} />
            Falar com um consultor no WhatsApp
          </button>
          <p className="text-gray-600 text-sm font-medium">
            Atendimento rápido • Sem compromisso • 100% humano
          </p>
        </div>
      </div>
    </section>
  );
}
