import Navbar from './components/Navbar';
import Hero from './components/Hero';import About from './components/About';
import Services from './components/Services';
import Team from './components/Team';
import Portfolio from './components/Portfolio';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';

function App() {
  useRevealOnScroll();

  return (
    <div className="min-h-screen bg-navy-950 text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Team />
        <Portfolio />
        <WhyUs />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
