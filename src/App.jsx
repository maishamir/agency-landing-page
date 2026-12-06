import "./App.scss";
import FeatureSection from "./components/FeatureSection/FeatureSection";
import Footer from "./components/Footer/Footer";
import Gallery from "./components/Gallery/Gallery";
import Hero from "./components/Hero/Hero";
import NavBar from "./components/NavBar/NavBar";
import ServiceSection from "./components/ServiceSection/ServiceSection";
import TestimonialSection from "./components/TestimonialSection/TestimonialSection";

function App() {
  return (
    <div className="app">
      <div className="app__container">
        <NavBar />
        <Hero />
        <FeatureSection />
        <ServiceSection />
        <TestimonialSection />
        <Gallery />
        <Footer />
      </div>
    </div>
  );
}

export default App;
