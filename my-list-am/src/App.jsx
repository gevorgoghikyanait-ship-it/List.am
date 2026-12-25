import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TopHeader from "./components/TopHeader";
import SearchAndCategories from "./components/SearchAndCategories";
import BusinessAndStories from "./components/BusinessAndStories";
import BuyWithDelivery from "./components/BuyWithDelivery";
import MileageCars from "./components/MileageCars";
import Footer from "./components/Footer";
import GlobalSnow from "./components/GlobalSnow";
import FavoritesPage from "./components/FavoritesPage";
import VerificationPage from "./components/VerificationPage";
import HelpPage from "./components/HelpPage";

function HomePage() {
  return (
    <>
      <SearchAndCategories />
      <BusinessAndStories />
      <BuyWithDelivery />
      <MileageCars />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f5f5f5] relative flex flex-col">
        <GlobalSnow />
        <TopHeader />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/verification" element={<VerificationPage />} />
            <Route path="/help" element={<HelpPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
