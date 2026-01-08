import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./componenets/Navbar";
import GamesPage from "./pages/GamesPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<GamesPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
}
