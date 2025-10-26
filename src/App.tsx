import React from "react";
import Navbar from "./components/Navbar";
import Slider from "./components/Slider";
import Collection from "./components/Collection";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <div>
      <Navbar />
      <Slider />
      <Collection />
      <Footer />
    </div>
  );
}

export default App;

