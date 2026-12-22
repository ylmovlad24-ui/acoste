import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ExpertiseDirections from '@/components/ExpertiseDirections';
import HowToOrder from '@/components/HowToOrder';
import Documents from '@/components/Documents';
import Contacts from '@/components/Contacts';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex-1" role="main">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:bg-gold focus:text-ink focus:px-4 focus:py-2 focus:z-50">
        Перейти к основному содержимому
      </a>
      <div id="main-content">
        <Header />
        <Hero />
        <About id="about" />
        <ExpertiseDirections />
        <HowToOrder />
        <Documents />
        <Contacts />
        <Footer />
      </div>
    </main>
  );
}
