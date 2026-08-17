import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Offers from "./components/Offers";
import Packages from "./components/Packages";
import Corporate from "./components/Corporate";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import BookingProcess from "./components/BookingProcess";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";

import "./App.css";

function App() {
  return (
    <>
      <LoadingScreen />
      <Navbar />

      <main id="home">
        <Hero />
        <Services />
        <Offers />
        <Packages />
        <Corporate />
        <WhyChooseUs />
        <Reviews />
        <BookingProcess />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;