import React from "react";

const categories = [
  {
    id: 1,
    title: "Անշարժ գույք",
    emojis: [
      { symbol: "🏠", className: "text-[34px] right-8 bottom-2 -rotate-6" },
      { symbol: "🔑", className: "text-[26px] right-2 bottom-2.5 rotate-12" },
    ],
  },
  {
    id: 2,
    title: "Տրանսպորտ",
    emojis: [
      { symbol: "🚙", className: "text-[34px] right-7 bottom-1.5" },
      { symbol: "🛵", className: "text-[24px] right-2 bottom-2" },
    ],
  },
  {
    id: 3,
    title: "Պահեստամասեր և աքսեսուարներ",
    emojis: [
      { symbol: "⚙️", className: "text-[30px] right-8 bottom-2.5" },
      { symbol: "🛞", className: "text-[26px] right-2 bottom-2" },
    ],
  },
  {
    id: 4,
    title: "Էլեկտրոնիկա",
    emojis: [
      { symbol: "🎁", className: "text-[28px] right-9 bottom-2.5" },
      { symbol: "📱", className: "text-[30px] right-2 bottom-2 rotate-6" },
      { symbol: "🎧", className: "text-[22px] right-15 bottom-2 -rotate-12" },
    ],
  },
  {
    id: 5,
    title: "Աշխատանք",
    emojis: [
      { symbol: "💻", className: "text-[32px] right-2.5 bottom-2" },
      { symbol: "⛑️", className: "text-[24px] right-10 bottom-1.5 -rotate-6" },
    ],
  },
  {
    id: 6,
    title: "Ծառայություններ",
    emojis: [
      { symbol: "🧰", className: "text-[32px] right-6 bottom-2" },
      { symbol: "🔧", className: "text-[24px] right-2 bottom-3.5 -rotate-45" },
    ],
  },
];

export default function SearchAndCategories() {
  return (
    <section className="w-full bg-white py-4">
      <div className="max-w-[1280px] mx-auto px-4 space-y-5">
        
        <div className="flex items-center gap-3">

          <button
            type="button"
            className="flex items-center gap-2.5 bg-[#e6f1fe] hover:bg-[#d8e9fd] transition-colors text-[#0073f7] font-semibold text-[15px] px-5 h-[48px] rounded-[14px] shrink-0 cursor-pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M4 6h16" />
              <path d="M4 12h10" />
              <path d="M4 18h14" />
            </svg>
            <span>Բաժիններ</span>
          </button>

          <div className="flex items-center flex-1 bg-[#f5f5f7] h-[48px] rounded-[14px] px-4 gap-3 focus-within:ring-2 focus-within:ring-[#0073f7]/30 transition-all">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>

            <input
              type="text"
              placeholder="Որոնում"
              className="w-full bg-transparent outline-none text-[15px] text-[#111827] placeholder:text-[#9ca3af]"
            />
            <button
              type="button"
              aria-label="Որոնել նկարով"
              className="text-[#0073f7] hover:opacity-80 transition-opacity cursor-pointer p-1 shrink-0"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M9 4 7.17 6H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-3.17L15 4H9zm3 14c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
              </svg>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#category-${cat.id}`}
              className="relative h-[108px] bg-[#f5f5f7] hover:bg-[#ededf0] transition-colors rounded-[16px] p-3.5 flex flex-col justify-between overflow-hidden group"
            >
              <span className="text-[13.5px] font-semibold text-[#111827] leading-snug max-w-[130px] z-10">
                {cat.title}
              </span>

              <div className="absolute inset-0 pointer-events-none select-none">
                {cat.emojis.map((item, idx) => (
                  <span
                    key={idx}
                    className={`absolute leading-none drop-shadow-sm transition-transform duration-300 group-hover:scale-110 ${item.className}`}
                  >
                    {item.symbol}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
