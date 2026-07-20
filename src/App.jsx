import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import Amenities from './components/Amenities';
import Rooms from './components/Rooms';
import Location from './components/Location';
import Standard from './components/Standard';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import MobileCTABar from './components/MobileCTABar';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-[12px] focus:uppercase focus:text-ink-inverse"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Showcase />
        <Amenities />
        <Rooms />
        <Location />
        <Standard />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <MobileCTABar />
    </>
  );
}
