export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5581997304469"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 shadow-2xl transition-all transform hover:scale-110 animate-pulse hover:animate-none"
      aria-label="Falar com Piter Turismo pelo WhatsApp"
      title="Entre em contato pelo WhatsApp"
    >
      <img
        src="https://i.ibb.co/TBmjBSc1/cone-whats.png"
        alt="Ícone do WhatsApp para contato direto"
        className="w-16 h-16"
        loading="lazy"
      />
    </a>
  );
}
