import React from "react";
import TopHeader from "./components/TopHeader";
import SearchAndCategories from "./components/SearchAndCategories";
import BusinessAndStories from "./components/BusinessAndStories";
import BuyWithDelivery from "./components/BuyWithDelivery";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <TopHeader />
      <SearchAndCategories />
      <BusinessAndStories />
      <BuyWithDelivery />
    </div>
  );
}
