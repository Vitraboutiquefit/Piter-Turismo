import { MapPin, ArrowRight } from 'lucide-react';

const destinations = [
  {
    name: 'Bahia',
    image: 'https://i.ibb.co/FkbqyXc4/Bahia.webp',
    message: 'Olá! Tenho interesse em conhecer a Bahia e gostaria de receber mais informações sobre pacotes e valores.',
  },
  {
    name: 'Fortaleza',
    image: 'https://i.ibb.co/Hv5HbNs/Fortaleza.png',
    message: 'Olá! Tenho interesse em conhecer Fortaleza e gostaria de receber mais informações sobre pacotes e valores.',
  },
  {
    name: 'Pernambuco',
    image: 'https://i.ibb.co/RGxVs6pB/Pernambuco.webp',
    message: 'Olá! Tenho interesse em conhecer Pernambuco e gostaria de receber mais informações sobre pacotes e valores.',
  },
  {
    name: 'Maceió',
    image: 'https://i.ibb.co/chvsMJBF/Macei.webp',
    message: 'Olá! Tenho interesse em conhecer Maceió e gostaria de receber mais informações sobre pacotes e valores.',
  },
];

export default function Destinations() {
  return (
    <section id="destinos" className="py-20 bg-white" aria-labelledby="destinations-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="destinations-title" className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Escolha seu próximo <span className="text-[#005fb9]">destino</span>
          </h2>
          <p className="text-xl text-gray-600">
            Conheça os destinos mais incríveis do Nordeste brasileiro
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((destination, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={destination.image}
                  alt={`Paisagem turística de ${destination.name} - Destino turístico no Nordeste`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 text-white mb-3">
                  <MapPin size={20} />
                  <h3 className="text-2xl font-bold">{destination.name}</h3>
                </div>

                <a
                  href={`https://wa.me/5581997304469?text=${encodeURIComponent(destination.message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#005fb9] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all"
                >
                  Viajar agora
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
