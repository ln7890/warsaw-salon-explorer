import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SalonList from "./pages/SalonList";
import SalonDetail from "./pages/SalonDetail";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <a href="/" className="logo">
            <span className="logo-icon">✂️</span>
            <span>Warsaw Salon Explorer</span>
          </a>
          <p className="header-sub">Find salons in Warsaw</p>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<SalonList />} />
            <Route path="/salon/:id" element={<SalonDetail />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>
            Data sourced from OpenStreetMap contributors · Ratings are
            illustrative
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
