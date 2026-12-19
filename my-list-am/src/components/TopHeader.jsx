import React from "react";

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

export default function Header() {
  return (
    <header className="w-full bg-[#121318] text-white">
      <div className="w-full border-b border-white/5">
        <div className="max-w-[1280px] mx-auto px-4 h-[42px] flex items-center justify-between text-[13px] font-medium">
          
          <div className="flex items-center gap-6 md:ml-[260px]">
            <a
              href="#create-shop"
              className="bg-[#3d3f4a] hover:bg-[#4b4e5b] transition-colors text-white px-4 py-1.5 rounded-full leading-none"
            >
              Ստեղծել Ձեր խանութը
            </a>

            <a
              href="#verification"
              className="text-white/95 hover:text-white transition-colors"
            >
              Նույնականացում
            </a>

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
            <a
              href="#help"
              className="text-white/95 hover:text-white transition-colors"
            >
              Տեղեկանք
            </a>

            <a
              href="#contact"
              className="text-white/95 hover:text-white transition-colors"
            >
              Հետադարձ կապ
            </a>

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
    </header>
  );
}
