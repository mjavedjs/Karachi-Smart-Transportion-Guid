import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LiveTraffic from './components/LiveTraffic';
import BusRoutes from './components/BusRoutes';
import FareCalculator from './components/FareCalculator';
import Carpool from './components/Carpool';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <LiveTraffic />
      <BusRoutes />
      <FareCalculator />
      <Carpool />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
