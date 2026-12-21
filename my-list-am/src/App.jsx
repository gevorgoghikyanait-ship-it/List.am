import React from "react";
import TopHeader from "./components/TopHeader";
import SearchAndCategories from "./components/SearchAndCategories";
import BusinessAndStories from "./components/BusinessAndStories";
import BuyWithDelivery from "./components/BuyWithDelivery";
import MileageCars from "./components/MileageCars";
import Footer from "./components/Footer";
import GlobalSnow from "./components/GlobalSnow";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] relative">
      <GlobalSnow />
      <TopHeader />
      <SearchAndCategories />
      <BusinessAndStories />
      <BuyWithDelivery />
      <MileageCars />
      <Footer />
    </div>
  );
}
