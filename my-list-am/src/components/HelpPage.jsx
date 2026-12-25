import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

const generateCaptcha = () => String(Math.floor(10000 + Math.random() * 90000));

export default function HelpPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState([]);
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      setFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) {
      setError("Խնդրում ենք լրացնել էլ.փոստի հասցեն և հաղորդագրությունը։");
      return;
    }
    if (captchaInput.trim() !== captchaCode) {
      setError("Անվտանգության կոդը սխալ է։");
      setCaptchaCode(generateCaptcha());
      setCaptchaInput("");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setEmail("");
    setMessage("");
    setFiles([]);
    setCaptchaCode(generateCaptcha());
    setCaptchaInput("");
    setSubmitted(false);
    setError("");
  };

  return (
    <section className="help-page w-full min-h-[75vh] bg-white">
      <div className="max-w-[1140px] mx-auto px-4 py-6">
        <nav className="text-[13px] text-[#6b7280] mb-5 flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-[#0073f7] transition-colors">
            Գլխավոր
          </Link>
          <span>›</span>
          <Link to="/help" className="hover:text-[#0073f7] transition-colors">
            Տեղեկանք
          </Link>
          <span>›</span>
          <span className="text-[#374151]">Հետադարձ կապ</span>
        </nav>

        <div className="help-layout grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10 items-start">
          <div className="min-w-0">
            <h1 className="help-title text-[26px] font-bold text-[#111827] mb-4">
              Հետադարձ կապ
            </h1>

            <p className="text-[14.5px] leading-relaxed text-[#1f2937] mb-4">
              Ունեք դիտողություններ` գրե՛ք մեզ: Մենք գնահատում ենք հետադարձ կապը: Սա Ձեր կայքն է,
              և Ձեր առաջարկներն օգնում են մեզ բարելավել այն:
            </p>

            <p className="text-[14.5px] leading-relaxed text-[#1f2937] mb-6">
              Խնդրում ենք նկարագրել Ձեր հարցը հնարավորինս մանրամասն: Եթե Ձեր հարցը կապված է
              արդեն գոյություն ունեցող հայտարարության հետ, խնդրում ենք նշել հայտարարության համարը:
            </p>

            <h2 className="text-[19px] font-bold text-[#111827] mb-3">
              Օգտակար տեղեկություն
            </h2>

            <ul className="space-y-1.5 text-[14.5px] text-[#0073f7] mb-7">
              <li>
                <a href="#faq" className="underline hover:text-[#0059c2]">
                  Հաճախակի տրվող հարցեր
                </a>
              </li>
              <li>
                <a href="#blocked" className="underline hover:text-[#0059c2]">
                  Ինչո՞ւ են հեռացվում և արգելափակվում հայտարարությունները
                </a>
              </li>
              <li>
                <a href="#report" className="underline hover:text-[#0059c2]">
                  Ինչպես տեղեկացնել խախտման մասին
                </a>
              </li>
            </ul>

            <div className="bg-[#f5f6f8] rounded-[14px] p-6 sm:p-8">
              {submitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="text-[18px] font-bold text-emerald-700">
                    Ձեր հաղորդագրությունը հաջողությամբ ուղարկվեց
                  </div>
                  <p className="text-[14px] text-[#4b5563]">
                    Մեր աջակցման թիմը կպատասխանի {email} հասցեին։
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-[8px] bg-[#007bff] hover:bg-[#0069d9] text-white text-[14px] font-medium cursor-pointer transition-colors"
                  >
                    Գրել նոր հաղորդագրություն
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="text-[13.5px] text-red-700 bg-red-50 border border-red-200 rounded-[8px] px-3.5 py-2.5">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-4 items-center">
                    <label className="text-[14px] text-[#1f2937]">
                      Ձեր էլ.փոստի հասցեն
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-[40px] px-3 rounded-[6px] border border-[#e5e7eb] bg-white text-[14px] focus:outline-none focus:border-[#007bff]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-4 items-start">
                    <label className="text-[14px] text-[#1f2937] sm:pt-2">
                      Ձեր հաղորդագրությունը
                    </label>
                    <textarea
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 rounded-[6px] border border-[#e5e7eb] bg-white text-[14px] resize-y focus:outline-none focus:border-[#007bff]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-4 items-start">
                    <label className="text-[14px] text-[#1f2937] sm:pt-2">
                      Կցել նկար
                    </label>
                    <div>
                      <div
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full min-h-[110px] rounded-[12px] border border-dashed border-[#d1d5db] bg-[#f9fafb] hover:bg-white transition-colors flex flex-col items-center justify-center p-4 cursor-pointer text-center"
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <div className="flex items-center gap-2.5 text-[14px] text-[#1f2937]">
                          <span className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-xs">
                            ↑
                          </span>
                          <span>
                            Քաշեք ֆայլերը կամ{" "}
                            <span className="underline font-medium">
                              վերբեռնեք սարքից
                            </span>
                          </span>
                        </div>
                        {files.length > 0 && (
                          <div className="mt-2 text-[12.5px] text-[#0073f7]">
                            Ընտրված է՝ {files.map((f) => f.name).join(", ")}
                          </div>
                        )}
                      </div>
                      <p className="text-[12.5px] text-[#6b7280] mt-2">
                        Կցեք նկար, որը կօգնի նկարագրել ձեր հարցումը:
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-4 items-center">
                    <label className="text-[14px] text-[#1f2937]">
                      Անվտանգության կոդ
                    </label>
                    <div className="flex items-center gap-3 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setCaptchaCode(generateCaptcha())}
                        title="Թարմացնել կոդը"
                        className="relative h-[40px] px-4 rounded-[6px] bg-white border border-[#e5e7eb] font-mono text-[18px] font-bold tracking-[4px] italic text-[#111827] select-none overflow-hidden cursor-pointer"
                      >
                        <span className="relative z-10">{captchaCode}</span>
                        <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <span className="w-full h-[1.5px] bg-[#111827]/70 -rotate-6" />
                        </span>
                        <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <span className="w-full h-[1.5px] bg-[#111827]/60 rotate-6" />
                        </span>
                      </button>

                      <input
                        type="text"
                        value={captchaInput}
                        onChange={(e) => setCaptchaInput(e.target.value)}
                        className="w-[90px] h-[40px] px-3 rounded-[6px] border border-[#e5e7eb] bg-white text-[15px] text-center focus:outline-none focus:border-[#007bff]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-center sm:pl-[120px]">
                    <button
                      type="submit"
                      className="px-8 py-2.5 rounded-[8px] bg-[#007bff] hover:bg-[#0069d9] text-white text-[14.5px] font-medium cursor-pointer transition-colors"
                    >
                      Ուղարկել
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <aside className="help-sidebar lg:border-l lg:border-gray-200 lg:pl-6 pt-1">
            <div className="text-[14px] font-semibold text-[#9ca3af] mb-2">
              Տեղեկանք
            </div>
            <div className="text-[14.5px] font-semibold text-[#111827]">
              Հետադարձ կապ
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
