import { ChevronDown, HelpCircle } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'Como faço para reservar minha viagem?',
    answer: 'É muito simples! Entre em contato conosco pelo WhatsApp ou preencha o formulário de orçamento. Nossa equipe irá te atender de forma personalizada e te auxiliar em todo o processo de reserva.',
  },
  {
    question: 'A viagem é segura?',
    answer: 'Sim! Trabalhamos apenas com parceiros confiáveis e de qualidade comprovada. Além disso, oferecemos suporte completo durante toda a sua viagem para garantir sua tranquilidade e segurança.',
  },
  {
    question: 'Quais destinos vocês atendem?',
    answer: 'Atendemos os principais destinos do Nordeste brasileiro, incluindo Bahia, Fortaleza, Pernambuco e Maceió. Também podemos organizar viagens para outros destinos conforme sua necessidade.',
  },
  {
    question: 'Posso falar direto pelo WhatsApp?',
    answer: 'Claro! Nosso WhatsApp está sempre disponível para te atender. É o canal mais rápido para tirar dúvidas, fazer orçamentos e receber atendimento personalizado.',
  },
  {
    question: 'Vocês oferecem pacotes personalizados?',
    answer: 'Sim! Entendemos que cada viagem é única. Por isso, criamos pacotes personalizados de acordo com suas preferências, orçamento e necessidades específicas.',
  },
  {
    question: 'Qual a forma de pagamento?',
    answer: 'Oferecemos diversas formas de pagamento para facilitar sua vida: PIX, cartão de crédito, débito e parcelamento. Entre em contato para conhecer todas as opções disponíveis.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white" aria-labelledby="faq-title">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#005fb9] rounded-2xl text-white mb-6" aria-hidden="true">
            <HelpCircle size={32} />
          </div>
          <h2 id="faq-title" className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Perguntas <span className="text-[#005fb9]">Frequentes</span>
          </h2>
          <p className="text-xl text-gray-600">
            Tire suas dúvidas sobre nossos serviços
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={24}
                  className={`flex-shrink-0 text-[#005fb9] transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://wa.me/5581997304469"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#005fb9] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#004a94] transition-all shadow-lg hover:shadow-xl"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
