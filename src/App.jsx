import "./App.scss";
import Button from "./components/Button/Button";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import TestimonialCard from "./components/TestimonialCard/TestimonialCard";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Button />
      <TestimonialCard />
      <Footer />
    </div>
  );
}

export default App;
