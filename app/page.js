import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Paths from '../components/Paths';
import Labs from '../components/Labs';
import QuadraticLab from '../components/QuadraticLab';
import Journey from '../components/Journey';
import JeeDashboard from '../components/JeeDashboard';
import WhyVisual from '../components/WhyVisual';
import Faq from '../components/Faq';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <Paths />
        <Labs />
        <QuadraticLab />
        <Journey />
        <JeeDashboard />
        <WhyVisual />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
