import React from "react";

const businessPages = [
  {
    id: 1,
    name: "Business 1",
    image: "https://upa.list.am/10397.jpg",
  },
  {
    id: 2,
    name: "Business 2",
    image: "https://upa.list.am/15656.jpg",
  },
  {
    id: 3,
    name: "Business 3",
    image: "https://upa.list.am/7656.jpg",
  },
  {
    id: 4,
    name: "Business 4",
    image: "https://upa.list.am/19265.jpg",
  },
  {
    id: 5,
    name: "Business 5",
    image: "https://upa.list.am/25471.jpg",
  },
  {
    id: 6,
    name: "Business 6",
    image: "https://upa.list.am/5998.jpg",
  },
  {
    id: 7,
    name: "Business 7",
    image: "https://upa.list.am/21258.jpg",
  },
  {
    id: 8,
    name: "Business 8",
    image: "https://upa.list.am/14950.jpg",
  },
];

const stories = [
  {
    id: 1,
    title: "Ձեր անվտանգու...",
    image: "https://sa.list.am/product-stories/4_card_1797150652_44911756.webp",
  },
  {
    id: 2,
    title: "Որտեղ նշել Ամանորը",
    image: "https://sa.list.am/product-stories/9_card_1797150718_49127868.webp",
  },
  {
    id: 3,
    title: "Նույնականա...",
    image: "https://sa.list.am/product-stories/3_card_1797150662_97362836.webp",
  },
  {
    id: 4,
    title: "Ամանորյա բոնուս",
    image: "https://sa.list.am/product-stories/12_card_1797573116_98793583.webp",
  },
  {
    id: 5,
    title: "Ամանորյա ապրանքներ",
    image: "https://sa.list.am/product-stories/10_card_1797150699_72150372.webp",
  },
  {
    id: 6,
    title: "Ինչպես վաճառել List...",
    image: "https://sa.list.am/product-stories/7_card_1797150674_73757119.webp",
  },
];

export default function BusinessAndStories() {
  return (
    <section className="w-full bg-white py-4">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* Ձախ մեծ հատված (Բիզնես էջեր + Stories) */}
          <div className="lg:col-span-9 flex flex-col gap-5">
            
            {/* 1. Բիզնես էջեր քարտ */}
            <div className="bg-white rounded-[20px] border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] p-5">
              <a
                href="#business-pages"
                className="inline-flex items-center gap-1.5 text-[18px] font-bold text-[#111827] hover:text-[#0073f7] transition-colors mb-4"
              >
                <span>Բիզնես էջեր</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9ca3af"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                {businessPages.map((biz) => (
                  <a
                    key={biz.id}
                    href={`#business-${biz.id}`}
                    title={biz.name}
                    className="aspect-square rounded-[14px] overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-md hover:scale-105 transition-all duration-200 block"
                  >
                    <img
                      src={biz.image}
                      alt={biz.name}
                      className="w-full h-full object-cover"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* 2. Stories (պատմությունների քարտեր) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {stories.map((story) => (
                <a
                  key={story.id}
                  href={`#story-${story.id}`}
                  className="p-[2px] rounded-[16px] bg-gradient-to-b from-[#0088ff] via-[#3b5bdb] to-[#7c3aed] hover:-translate-y-1 transition-transform duration-200 block group"
                >
                  <div className="h-[155px] rounded-[14px] overflow-hidden relative border-2 border-white bg-gray-100">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 left-2 right-2 text-[11.5px] font-semibold text-[#111827] leading-tight line-clamp-2 drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)] z-10">
                      {story.title}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Աջ հատված․ Գովազդային բաներ */}
          <div className="lg:col-span-3">
            <a
              href="#advertise"
              className="h-full min-h-[300px] w-full rounded-[20px] overflow-hidden border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow block group"
            >
              <img
                src="https://upa.list.am/listcamp_24.jpg?v=1789391976"
                alt="Այստեղ կարող է լինել Ձեր գովազդը"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
