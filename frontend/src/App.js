import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Import pages
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Series from "./pages/Series";
import Journal from "./pages/Journal";
import Fragments from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/series" element={<Series />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/fragments" element={<Fragments />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
