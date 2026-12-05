import "./App.scss";
import Button from "./components/Button/Button";
import Footer from "./components/Footer/Footer";
import NavBar from "./components/NavBar/NavBar";
import TestimonialCard from "./components/TestimonialCard/TestimonialCard";

function App() {
  return (
    <div className="app">
      <NavBar />
      <Button />
      <Button variant="red" />
      <TestimonialCard />
      <Footer />
    </div>
  );
}

export default App;
