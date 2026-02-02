import { MapPin, Calendar, Clock, DollarSign, ArrowRight } from 'lucide-react';

export default function FortalezaExcursion() {
  return (
    <section className="py-16 bg-white relative overflow-hidden" aria-labelledby="fortaleza-excursion-title">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <div className="inline-block bg-gradient-to-r from-[#005fb9] to-[#0099ff] text-white px-4 py-1.5 rounded-full text-xs font-semibold mb-4">
            Destacado
          </div>
          <h2 id="fortaleza-excursion-title" className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-2">
            Excursão para <span className="bg-gradient-to-r from-[#005fb9] to-[#0099ff] bg-clip-text text-transparent">Fortaleza</span>
          </h2>
          <p className="text-lg text-gray-600">Outubro 2026 • Viva dias inesquecíveis nas praias mais famosas do Ceará</p>
        </div>

        <div className="bg-gradient-to-br from-[#005fb9] to-[#0099ff] rounded-3xl overflow-hidden shadow-2xl mb-12">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-10 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-8">Portal da Praia Hotel</h3>

                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-white/80 mb-1">Saída</p>
                      <p className="font-bold text-lg">09/10 • 19:00h</p>
                      <p className="text-sm text-white/70">Posto de saúde Rosina Labanca</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-white/80 mb-1">Retorno</p>
                      <p className="font-bold text-lg">12/10 • 16:00h</p>
                      <p className="text-sm text-white/70">2 diárias + café da manhã</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-white/80 mb-1">Hospedagem</p>
                      <p className="font-bold text-lg">Fortaleza - CE</p>
                      <p className="text-sm text-white/70">Excelente localização e segurança</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/30 pt-6">
                  <h4 className="text-lg font-bold mb-3">Roteiro</h4>
                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <p className="font-bold mb-1">10/10 (Sábado)</p>
                      <ul className="text-white/80 space-y-1">
                        <li>• Canoa Quebrada</li>
                        <li>• Engenho de Cana</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-bold mb-1">11/10 (Domingo)</p>
                      <ul className="text-white/80 space-y-1">
                        <li>• Mercado Central</li>
                        <li>• Praia Cumbuco</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-bold mb-1">12/10 (Segunda)</p>
                      <ul className="text-white/80 space-y-1">
                        <li>• Check-out 12h</li>
                        <li>• Retorno 16h</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <div className="flex-1 bg-white/20 rounded-lg p-4">
                  <p className="text-white/80 text-sm mb-1">Valor por pessoa</p>
                  <p className="text-2xl font-bold">R$ 850</p>
                </div>
                <div className="flex-1 bg-white/20 rounded-lg p-4">
                  <p className="text-white/80 text-sm mb-1">Pagamento</p>
                  <p className="text-2xl font-bold">10x PIX</p>
                </div>
              </div>
            </div>

            <div className="relative h-96 lg:h-auto min-h-full">
              <video
                controls
                className="w-full h-full object-cover"
                poster="https://i.ibb.co/cKxM4xqv/capa-v-deo.webp"
                preload="metadata"
                aria-label="Vídeo promocional da excursão para Fortaleza mostrando praias e atrações turísticas"
              >
                <source
                  src="https://res.cloudinary.com/dis2easfx/video/upload/v1769890120/SnapInsta.to_AQMnUFsRxuIonk8ot7lGnBHjKLeyqYJJOTMsd2otgjw-fr1vhj33CHSf0P38oYTkA3Seq6CqXjRZLO1VEjfSCvFq_sem9x0.mp4"
                  type="video/mp4"
                />
                Seu navegador não suporta vídeos HTML5.
              </video>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-l-4 border-green-600">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center text-white">
                <DollarSign size={20} />
              </div>
              <h4 className="font-bold text-gray-900">Valor</h4>
            </div>
            <p className="text-3xl font-bold text-green-600 mb-2">R$ 850</p>
            <p className="text-sm text-gray-600 mb-3">Por pessoa</p>
            <div className="bg-white rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">PIX</p>
              <p className="font-bold text-[#005fb9]">81 9 9730-4469</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 border-l-4 border-gray-600">
            <h4 className="font-bold text-gray-900 mb-4">Incluso na Viagem</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-gray-700">
                <div className="w-2 h-2 bg-[#005fb9] rounded-full"></div>
                2 diárias de hospedagem
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <div className="w-2 h-2 bg-[#005fb9] rounded-full"></div>
                Café da manhã completo
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <div className="w-2 h-2 bg-[#005fb9] rounded-full"></div>
                Roteiro completo
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <div className="w-2 h-2 bg-[#005fb9] rounded-full"></div>
                Transporte rodoviário
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-l-4 border-red-600">
            <h4 className="font-bold text-gray-900 mb-4">Informações</h4>
            <p className="text-sm text-gray-700 mb-4">
              <strong>Responsável:</strong> Piter Turismo
            </p>
            <div className="bg-white rounded-lg p-3">
              <p className="text-xs font-semibold text-red-600">
                Não aceitamos devolução
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <a
            href="https://wa.me/5581997304469"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#005fb9] to-[#0099ff] text-white px-12 py-4 rounded-full font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl"
          >
            Garanta sua vaga agora
            <ArrowRight size={20} />
          </a>
          <p className="text-gray-600 mt-5 text-sm">
            Vagas limitadas • Reserve com antecedência
          </p>
        </div>
      </div>
    </section>
  );
}
