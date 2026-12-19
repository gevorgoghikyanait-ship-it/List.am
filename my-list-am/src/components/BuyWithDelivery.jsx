import React, { useState } from "react";

const deliveryItems = [
  {
    id: 1,
    price: "170,000 ֏",
    title: "Tissot Carson Automatic Powermatic 80",
    image: "https://img.list.am/r/058/105016058.webp",
  },
  {
    id: 2,
    price: "30,000 ֏",
    title: "Էլեկտրական տաքացուցիչ 2000 Վտ,...",
    image: "https://img.list.am/r/095/104220095.webp",
  },
  {
    id: 3,
    price: "7,000 ֏",
    title: "Садж из Нержавеющей стали",
    image: "https://img.list.am/r/842/86007842.webp",
  },
  {
    id: 4,
    price: "18,000 ֏",
    title: "Lixiang L6, L7, L9 Օրիգինալ...",
    image: "https://img.list.am/r/795/101838795.webp",
  },
  {
    id: 5,
    price: "300,000 ֏",
    title: "Օծանելիք Tiziana Terenzi Atlantide",
    image: "https://img.list.am/r/572/102510572.webp",
  },
];

// Ձյան փաթիլների դիրքերը, չափերն ու արագությունները (խիտ տարբերակ)
const snowflakes = [
  { left: "2%", size: "text-[14px]", duration: "7.5s", delay: "0s", char: "❄" },
  { left: "5%", size: "text-[7px]", duration: "5.5s", delay: "1.2s", char: "•" },
  { left: "8%", size: "text-[11px]", duration: "8.5s", delay: "2.4s", char: "✦" },
  { left: "11%", size: "text-[16px]", duration: "10s", delay: "0.4s", char: "❄" },
  { left: "15%", size: "text-[6px]", duration: "6s", delay: "3.1s", char: "•" },
  { left: "18%", size: "text-[12px]", duration: "9s", delay: "1.8s", char: "❄" },
  { left: "21%", size: "text-[9px]", duration: "6.8s", delay: "0.7s", char: "✦" },
  { left: "25%", size: "text-[7px]", duration: "5.8s", delay: "2.9s", char: "•" },
  { left: "28%", size: "text-[15px]", duration: "10.5s", delay: "1.1s", char: "❄" },
  { left: "32%", size: "text-[10px]", duration: "7.2s", delay: "3.8s", char: "✦" },
  { left: "35%", size: "text-[17px]", duration: "11s", delay: "0.3s", char: "❄" },
  { left: "38%", size: "text-[6px]", duration: "5.2s", delay: "2.1s", char: "•" },
  { left: "42%", size: "text-[13px]", duration: "8.8s", delay: "1.5s", char: "❄" },
  { left: "45%", size: "text-[8px]", duration: "6.4s", delay: "4.2s", char: "•" },
  { left: "49%", size: "text-[18px]", duration: "10.2s", delay: "0.9s", char: "❄" },
  { left: "52%", size: "text-[10px]", duration: "7.6s", delay: "2.7s", char: "✦" },
  { left: "56%", size: "text-[7px]", duration: "5.9s", delay: "0.1s", char: "•" },
  { left: "59%", size: "text-[14px]", duration: "9.4s", delay: "3.4s", char: "❄" },
  { left: "63%", size: "text-[9px]", duration: "6.7s", delay: "1.6s", char: "✦" },
  { left: "66%", size: "text-[16px]", duration: "10.8s", delay: "2.2s", char: "❄" },
  { left: "70%", size: "text-[6px]", duration: "5.4s", delay: "3.9s", char: "•" },
  { left: "73%", size: "text-[12px]", duration: "8.2s", delay: "0.6s", char: "❄" },
  { left: "77%", size: "text-[8px]", duration: "6.1s", delay: "2.5s", char: "•" },
  { left: "80%", size: "text-[15px]", duration: "9.8s", delay: "1.3s", char: "❄" },
  { left: "84%", size: "text-[10px]", duration: "7.4s", delay: "3.5s", char: "✦" },
  { left: "87%", size: "text-[7px]", duration: "5.7s", delay: "0.8s", char: "•" },
  { left: "90%", size: "text-[16px]", duration: "10.4s", delay: "2.0s", char: "❄" },
  { left: "93%", size: "text-[9px]", duration: "6.9s", delay: "1.4s", char: "✦" },
  { left: "96%", size: "text-[13px]", duration: "8.6s", delay: "3.2s", char: "❄" },
  { left: "98%", size: "text-[6px]", duration: "5.5s", delay: "0.5s", char: "•" },
];

export default function BuyWithDelivery() {
  const [liked, setLiked] = useState({});

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="w-full bg-white py-4">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#2d1a4d] via-[#371f5c] to-[#271544] pt-6 pb-12 px-6 shadow-[0_6px_24px_rgba(45,26,77,0.18)]">
          
          {/* Ձյան անիմացիայի շերտ */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
            {snowflakes.map((flake, idx) => (
              <span
                key={idx}
                className={`animate-snow absolute -top-6 text-white/90 select-none ${flake.size}`}
                style={{
                  left: flake.left,
                  animationDuration: flake.duration,
                  animationDelay: flake.delay,
                }}
              >
                {flake.char}
              </span>
            ))}
          </div>

          {/* Վերևի վերնագիր + Տեսնել բոլորը կոճակ */}
          <div className="relative z-10 flex items-start justify-between gap-4 mb-5">
            <div>
              <h2 className="text-[22px] font-bold text-white leading-tight">
                Գնել առաքումով
              </h2>
              <p className="text-[13.5px] text-white/80 mt-1">
                List-ի վաճառողներից՝ առաքմամբ մինչև ձեր դուռը։
              </p>
            </div>

            <a
              href="#delivery-all"
              className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 transition-colors text-white text-[13px] font-medium px-4 py-2 rounded-full backdrop-blur-sm shrink-0"
            >
              <span>Տեսնել բոլորը</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </a>
          </div>

          {/* Ապրանքների քարտերի շարք */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {deliveryItems.map((item) => (
              <div key={item.id} className="group flex flex-col">
                {/* Նկարի հատված */}
                <div className="relative aspect-square rounded-[16px] bg-white overflow-hidden shadow-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Սրտիկի (հավանելու) կոճակ */}
                  <button
                    type="button"
                    onClick={() => toggleLike(item.id)}
                    aria-label="Ավելացնել նախընտրածներում"
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center cursor-pointer transition-transform active:scale-90"
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill={liked[item.id] ? "#ef4444" : "none"}
                      stroke={liked[item.id] ? "#ef4444" : "#6b7280"}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </button>

                  {/* Մանուշակագույն զամբյուղի կոճակ */}
                  <button
                    type="button"
                    aria-label="Ավելացնել զամբյուղում"
                    className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-white hover:bg-[#f3e8ff] shadow-md flex items-center justify-center text-[#7c3aed] cursor-pointer transition-transform hover:scale-105 active:scale-95"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.21 9l-4.38-6.56c-.19-.28-.51-.42-.83-.42-.32 0-.64.14-.83.43L6.79 9H2c-.55 0-1 .45-1 1 0 .09.01.18.04.27l2.54 9.27c.23.84 1 1.46 1.92 1.46h13c.92 0 1.69-.62 1.93-1.46l2.54-9.27L23 10c0-.55-.45-1-1-1h-4.79zM9 9l3-4.4L15 9H9z" />
                    </svg>
                  </button>
                </div>

                {/* Գին և անվանում */}
                <div className="mt-2.5 text-white">
                  <div className="text-[16px] font-bold leading-snug">
                    {item.price}
                  </div>
                  <p className="text-[13px] text-white/90 leading-snug mt-0.5 line-clamp-2">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Ներքևի սպիտակ/երկնագույն ձյան ալիքը */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10">
            <svg
              viewBox="0 0 1440 70"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-[38px] md:h-[48px] block"
              preserveAspectRatio="none"
            >
              <path
                d="M0 32C140 12 260 44 420 34C580 24 720 4 900 22C1080 40 1260 10 1440 28V70H0V32Z"
                fill="#dbeafe"
                fillOpacity="0.65"
              />
              <path
                d="M0 44C180 22 340 50 540 36C740 22 920 48 1120 34C1260 24 1360 36 1440 42V70H0V44Z"
                fill="#ffffff"
              />
            </svg>
          </div>

        </div>
      </div>
    </section>
  );
}
