import Header from './components/Header';
import Hero from './components/Hero';
import FortalezaExcursion from './components/FortalezaExcursion';
import Destinations from './components/Destinations';
import ContactForm from './components/ContactForm';
import HowItWorks from './components/HowItWorks';
import About from './components/About';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <FortalezaExcursion />
      <Destinations />
      <HowItWorks />
      <About />
      <ContactForm />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
