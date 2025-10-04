import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/pages/Home";
import Footer from "./components/pages/Footer";
import Dessert from "./components/pages/Dessert";
import Contact from "./components/pages/Contact";




export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Dessert" element={<Dessert />} />
        <Route path= "/brownies" element={<Contact />} />
       
          
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}
