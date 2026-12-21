import React from "react";

const flakes = [
  { left: "3%", size: "text-[12px]", duration: "18s", delay: "0s", char: "❄" },
  { left: "9%", size: "text-[8px]", duration: "14s", delay: "2s", char: "•" },
  { left: "16%", size: "text-[14px]", duration: "21s", delay: "4s", char: "❄" },
  { left: "23%", size: "text-[10px]", duration: "16s", delay: "1s", char: "✦" },
  { left: "31%", size: "text-[7px]", duration: "13s", delay: "6s", char: "•" },
  { left: "39%", size: "text-[13px]", duration: "19s", delay: "3s", char: "❄" },
  { left: "47%", size: "text-[9px]", duration: "15s", delay: "8s", char: "•" },
  { left: "54%", size: "text-[15px]", duration: "22s", delay: "2.5s", char: "❄" },
  { left: "62%", size: "text-[8px]", duration: "14.5s", delay: "5s", char: "✦" },
  { left: "69%", size: "text-[12px]", duration: "17.5s", delay: "1.5s", char: "❄" },
  { left: "76%", size: "text-[7px]", duration: "13.5s", delay: "7s", char: "•" },
  { left: "84%", size: "text-[14px]", duration: "20s", delay: "3.5s", char: "❄" },
  { left: "91%", size: "text-[9px]", duration: "15.5s", delay: "0.5s", char: "✦" },
  { left: "96%", size: "text-[11px]", duration: "18.5s", delay: "4.5s", char: "•" },
];

export default function GlobalSnow() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
      {flakes.map((flake, idx) => (
        <span
          key={idx}
          className={`animate-global-snow absolute -top-6 text-[#93c5fd]/70 select-none ${flake.size}`}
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
  );
}
