import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFavoritesStore } from "./useFavoritesStore";


export default function FavoritesPage() {
  const { favorites, removeFavorite, clearFavorites } = useFavoritesStore();
  const [filter, setFilter] = useState("all"); // all | delivery | car

  const filteredItems =
    filter === "all"
      ? favorites
      : favorites.filter((item) => item.category === filter);

  return (
    <section className="w-full min-h-[70vh] bg-[#f5f5f5] py-8">
      <div className="max-w-[1280px] mx-auto px-4">
        
        {/* Վերնագիր և Մաքրել կոճակ */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <h1 className="text-[26px] font-bold text-[#111827]">
              Նախընտրածներ
            </h1>
            <span className="bg-[#e6f1fe] text-[#0073f7] text-[14px] font-bold px-3 py-0.5 rounded-full">
              {favorites.length}
            </span>
          </div>

          {favorites.length > 0 && (
            <button
              type="button"
              onClick={clearFavorites}
              className="text-[14px] font-medium text-[#ef4444] hover:text-[#dc2626] hover:bg-red-50 px-4 py-2 rounded-[12px] transition-colors cursor-pointer self-start sm:self-auto"
            >
              Մաքրել բոլորը
            </button>
          )}
        </div>

        {/* Ֆիլտրի կոճակներ (եթե գոնե 1 բան կա) */}
        {favorites.length > 0 && (
          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
            {[
              { id: "all", label: "Բոլորը" },
              { id: "delivery", label: "Առաքումով" },
              { id: "car", label: "Մեքենաներ" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer shrink-0 ${
                  filter === tab.id
                    ? "bg-[#0073f7] text-white"
                    : "bg-white text-[#374151] hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Դատարկ վիճակ */}
        {favorites.length === 0 ? (
          <div className="bg-white rounded-[24px] border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] p-12 text-center flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-[#fef2f2] flex items-center justify-center mb-4">
              <svg
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ef4444"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </div>
            <h2 className="text-[20px] font-bold text-[#111827]">
              Ձեր նախընտրածների ցանկը դատարկ է
            </h2>
            <p className="text-[14px] text-[#6b7280] mt-2 max-w-[380px]">
              Սեղմեք սրտիկի վրա ցանկացած հայտարարության անկյունում՝ այն այստեղ
              պահպանելու և հեշտությամբ գտնելու համար։
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center justify-center bg-[#0073f7] hover:bg-[#0062d1] text-white font-semibold text-[14.5px] px-6 py-3 rounded-[14px] transition-colors"
            >
              Վերադառնալ գլխավոր էջ
            </Link>
          </div>
        ) : (
          /* Նախընտրած քարտերի ցանց */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[16px] p-2.5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col group"
              >
                <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Հեռացնելու (կարմիր սրտիկ) կոճակ */}
                  <button
                    type="button"
                    onClick={() => removeFavorite(item.id)}
                    aria-label="Հեռացնել նախընտրածներից"
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-sm flex items-center justify-center cursor-pointer transition-transform active:scale-90"
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="#ef4444"
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </button>

                  {item.category === "delivery" && (
                    <span className="absolute bottom-2 left-2 bg-[#7c3aed] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      Առաքումով
                    </span>
                  )}
                </div>

                <div className="mt-2.5 px-1 flex flex-col gap-0.5">
                  <div className="text-[16px] font-bold text-[#111827]">
                    {item.price}
                  </div>
                  <div className="text-[13px] text-[#1f2937] leading-snug line-clamp-2">
                    {item.title}
                  </div>
                  {item.location && (
                    <div className="text-[11.5px] text-[#6b7280] mt-0.5">
                      {item.location}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
