import React from "react";
import { Link } from "react-router-dom";
import { useFavoritesStore } from "./useFavoritesStore";
import { useVerificationStore } from "./useVerificationStore";

const ArmenianFlag = () => (
  <svg
    width="20"
    height="14"
    viewBox="0 0 20 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="rounded-[2px] shrink-0"
  >
    <rect width="20" height="4.67" fill="#D90012" />
    <rect y="4.67" width="20" height="4.67" fill="#0033A0" />
    <rect y="9.33" width="20" height="4.67" fill="#F2A800" />
  </svg>
);

const BasketIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 11l4-7" />
    <path d="M19 11l-4-7" />
    <path d="M2 11h20" />
    <path d="M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
  </svg>
);

const HeartIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

export default function TopHeader() {
  const favoritesCount = useFavoritesStore((state) => state.favorites.length);
  const verificationStatus = useVerificationStore((state) => state.status);

  return (
    <header className="w-full">
      <div className="w-full bg-[#121318] text-white border-b border-white/5">
        <div className="max-w-[1280px] mx-auto px-4 h-[42px] flex items-center justify-between text-[13px] font-medium">
          <div className="flex items-center gap-6 md:ml-[260px]">
            <a
              href="#create-shop"
              className="bg-[#3d3f4a] hover:bg-[#4b4e5b] transition-colors text-white px-4 py-1.5 rounded-full leading-none"
            >
              Ստեղծել Ձեր խանութը
            </a>
            <Link
              to="/verification"
              className="text-white/95 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>Նույնականացում</span>
              {verificationStatus === "verified" && (
                <span
                  className="w-2 h-2 rounded-full bg-emerald-400"
                  title="Նույնականացված է"
                />
              )}
            </Link>
            <a
              href="#delivery"
              className="text-white/95 hover:text-white transition-colors"
            >
              List Առաքում
            </a>
            <a
              href="#ads"
              className="flex items-center gap-2 text-white/95 hover:text-white transition-colors"
            >
              <span>List Գովազդ</span>
              <span className="bg-[#ff3b7c] text-white text-[11px] font-semibold px-2 py-[2px] rounded-full leading-tight">
                Նոր
              </span>
            </a>
          </div>

          <div className="flex items-center gap-6">
            <Link
              to="/help"
              className="text-white/95 hover:text-white transition-colors"
            >
              Տեղեկանք
            </Link>
            <Link
              to="/help"
              className="text-white/95 hover:text-white transition-colors"
            >
              Հետադարձ կապ
            </Link>
            <button
              type="button"
              aria-label="Լեզու"
              className="flex items-center cursor-pointer hover:opacity-85 transition-opacity"
            >
              <ArmenianFlag />
            </button>
          </div>
        </div>
      </div>

      <div className="w-full bg-white border-b border-gray-100">
        <div className="max-w-[1280px] mx-auto px-4 h-[72px] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-0 group relative">
            <div className="relative -mt-3 z-10">
              <img
                src="https://www.list.am/img/redesign/icons/christmas/logo_ornament.svg?v=2"
                alt="List.am ornament"
                className="w-[46px] h-auto animate-ornament select-none"
              />
            </div>
            <img
              src="https://www.list.am/img/redesign/icons/christmas/logo_wordmark.svg"
              alt="List.am"
              className="h-[34px] w-auto select-none -ml-1"
            />
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to="/favorites"
              aria-label="Նախընտրածներ"
              title="Նախընտրածներ"
              className="relative text-[#1f2937] hover:text-[#ef4444] transition-colors cursor-pointer p-1"
            >
              <HeartIcon />
              {favoritesCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#ef4444] text-white text-[10px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center leading-none">
                  {favoritesCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label="Զամբյուղ"
              className="text-[#1f2937] hover:text-[#0073f7] transition-colors cursor-pointer p-1"
            >
              <BasketIcon />
            </button>

            <Link
              to="/verification"
              className="px-6 py-2 rounded-full border border-[#0073f7] text-[#0073f7] hover:bg-[#0073f7]/5 transition-colors text-[14px] font-medium leading-none flex items-center justify-center h-[40px]"
            >
              Մուտք
            </Link>

            <a
              href="#add"
              className="px-6 py-2 rounded-full bg-[#0073f7] hover:bg-[#0061d5] transition-colors text-white text-[14px] font-medium leading-none flex items-center justify-center h-[40px]"
            >
              Տեղադրել հայտարարություն
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
