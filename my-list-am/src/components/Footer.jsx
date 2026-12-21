import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#f5f5f5] border-t border-gray-200/70 py-5 mt-6">
      <div className="max-w-[1280px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13.5px] text-[#374151]">
        
        {/* Ձախ հատված․ Copyright */}
        <div className="text-[#1f2937]">© 2005-2026 List.am</div>

        {/* Աջ հատված․ Հղումներ */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href="#help"
            className="hover:text-[#0073f7] transition-colors"
          >
            Տեղեկանք
          </a>
          <a
            href="#contact"
            className="hover:text-[#0073f7] transition-colors"
          >
            Հետադարձ կապ
          </a>
          <a
            href="#terms"
            className="hover:text-[#0073f7] transition-colors"
          >
            Օգտագործման համաձայնագիր
          </a>
        </div>

      </div>
    </footer>
  );
}
