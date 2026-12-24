import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useVerificationStore } from "./useVerificationStore";

export default function VerificationPage() {
  const navigate = useNavigate();
  const { status, formData, updateFormData, submitVerification, resetVerification } =
    useVerificationStore();

  const [loginValue, setLoginValue] = useState(formData.phone || formData.email || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginValue.trim()) {
      setError("Խնդրում ենք մուտքագրել հեռախոսահամար կամ էլ. փոստ։");
      return;
    }
    if (!password.trim()) {
      setError("Խնդրում ենք մուտքագրել գաղտնաբառը։");
      return;
    }

    updateFormData({
      fullName: formData.fullName || "Օգտատեր",
      phone: loginValue.trim(),
      email: loginValue.includes("@") ? loginValue.trim() : "",
      docNumber: formData.docNumber || "ID-VERIFIED",
      agreed: true,
    });
    submitVerification();
    setError("");
  };

  const handleImIdLogin = () => {
    updateFormData({
      fullName: "Հաստատված օգտատեր (imID)",
      phone: "+374 XX XXX XXX",
      docType: "id_card",
      docNumber: "IMID-VERIFIED",
      agreed: true,
    });
    submitVerification();
    setError("");
  };

  if (status === "verified") {
    return (
      <section className="w-full min-h-[75vh] bg-white flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-[380px] text-center">
          <div className="inline-flex items-center gap-1.5 bg-[#e6f9ed] text-[#059669] px-3.5 py-1.5 rounded-full text-[13.5px] font-semibold mb-4">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#00c853">
              <path d="M12 2l2.4 2.1 3.1-.3 1.2 2.9 2.9 1.2-.3 3.1L23.4 12l-2.1 2.4.3 3.1-2.9 1.2-1.2 2.9-3.1-.3L12 23.4l-2.4-2.1-3.1.3-1.2-2.9-2.9-1.2.3-3.1L.6 12l2.1-2.4-.3-3.1 2.9-1.2 1.2-2.9 3.1.3L12 2zm-1.1 13.6l5.3-5.3-1.4-1.4-3.9 3.9-1.8-1.8-1.4 1.4 3.2 3.2z" />
            </svg>
            Հաստատված օգտատեր
          </div>

          <h1 className="text-[22px] font-bold text-[#111827] mb-2">
            Դուք մուտք եք գործել
          </h1>
          <p className="text-[14px] text-[#6b7280] mb-6">
            {formData.fullName} ({formData.phone || formData.email})
          </p>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full h-[46px] rounded-[8px] bg-[#007bff] hover:bg-[#0069d9] text-white text-[15px] font-medium transition-colors cursor-pointer"
            >
              Գլխավոր էջ
            </button>
            <button
              type="button"
              onClick={resetVerification}
              className="w-full h-[46px] rounded-[8px] bg-[#f3f4f6] hover:bg-[#e5e7eb] text-[#374151] text-[14.5px] font-medium transition-colors cursor-pointer"
            >
              Դուրս գալ
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full min-h-[75vh] bg-white flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-[380px] flex flex-col items-center">
        {/* Վերնագիր */}
        <h1 className="text-[22px] font-bold text-[#000000] mb-6">
          List.am Մուտք
        </h1>

        <form onSubmit={handleLogin} className="w-full space-y-4">
          {error && (
            <div className="text-[13px] text-red-600 bg-red-50 border border-red-200 rounded-[8px] px-3 py-2">
              {error}
            </div>
          )}

          {/* Հեռախոս կամ էլ. փոստ */}
          <input
            type="text"
            value={loginValue}
            onChange={(e) => setLoginValue(e.target.value)}
            placeholder="Հեռախոս կամ էլ.փոստ"
            className="w-full h-[48px] px-4 rounded-[8px] border border-[#374151] text-[15px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:border-[#007bff]"
          />

          {/* Գաղտնաբառ + Մոռացել եք */}
          <div className="relative w-full">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Գաղտնաբառ"
              className="w-full h-[48px] pl-4 pr-28 rounded-[8px] bg-[#f3f4f6] border border-[#e5e7eb] text-[15px] text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:border-[#007bff] focus:bg-white transition-colors"
            />
            <button
              type="button"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[13.5px] text-[#4b5563] hover:text-[#111827] cursor-pointer"
            >
              Մոռացել եք
            </button>
          </div>

          {/* Մուտք կոճակ */}
          <button
            type="submit"
            className="w-full h-[46px] rounded-[8px] bg-[#007bff] hover:bg-[#0069d9] text-white text-[15px] font-medium transition-colors cursor-pointer"
          >
            Մուտք
          </button>
        </form>

        {/* Հաստատված օգտատեր բեյջ */}
        <div className="mt-10 flex flex-col items-center gap-2.5 w-full">
          <div className="inline-flex items-center gap-1.5 bg-[#e6f9ed] text-[#1f2937] px-3 py-1 rounded-[6px] text-[13.5px] font-medium">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#00c853">
              <path d="M12 2l2.4 2.1 3.1-.3 1.2 2.9 2.9 1.2-.3 3.1L23.4 12l-2.1 2.4.3 3.1-2.9 1.2-1.2 2.9-3.1-.3L12 23.4l-2.4-2.1-3.1.3-1.2-2.9-2.9-1.2.3-3.1L.6 12l2.1-2.4-.3-3.1 2.9-1.2 1.2-2.9 3.1.3L12 2zm-1.1 13.6l5.3-5.3-1.4-1.4-3.9 3.9-1.8-1.8-1.4 1.4 3.2 3.2z" />
            </svg>
            <span>Հաստատված օգտատեր</span>
          </div>

          <p className="text-[14.5px] text-[#111827] font-medium">
            Առանձնացեք imID նշանով
          </p>

          {/* Մուտք imID-ով կոճակ */}
          <button
            type="button"
            onClick={handleImIdLogin}
            className="mt-1 w-full h-[46px] rounded-[8px] bg-[#0b2a2e] hover:bg-[#10383d] text-white text-[15px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Մուտք</span>
            <span className="inline-flex items-center font-bold tracking-tight">
              <span className="text-white">im</span>
              <span className="text-[#4ade80] ml-0.5 flex items-center">
                ID
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ml-0.5"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
            </span>
            <span>-ով</span>
          </button>
        </div>

        {/* կամ */}
        <div className="my-5 text-[14px] text-[#111827]">կամ</div>

        {/* Սոցիալական ցանցերի պատկերակներ */}
        <div className="flex items-center justify-center gap-6">
          {/* Google */}
          <button
            type="button"
            aria-label="Google"
            className="w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
          >
            <svg width="28" height="28" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          </button>

          {/* Facebook */}
          <button
            type="button"
            aria-label="Facebook"
            className="w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </button>

          {/* Mail.ru (@) */}
          <button
            type="button"
            aria-label="Mail.ru"
            className="w-10 h-10 rounded-full bg-[#005FF9] flex items-center justify-center text-[#FFD100] font-bold text-[19px] hover:scale-110 transition-transform cursor-pointer"
          >
            @
          </button>

          {/* VK */}
          <button
            type="button"
            aria-label="VK"
            className="w-10 h-10 rounded-full bg-[#0077FF] flex items-center justify-center text-white font-bold text-[13px] tracking-tighter hover:scale-110 transition-transform cursor-pointer"
          >
            VK
          </button>

          {/* Yandex */}
          <button
            type="button"
            aria-label="Yandex"
            className="w-10 h-10 rounded-full bg-[#FC3F1D] flex items-center justify-center text-white font-bold text-[19px] hover:scale-110 transition-transform cursor-pointer"
          >
            Y
          </button>
        </div>

        {/* Դեռ գրանցված չե՞ք */}
        <Link
          to="/"
          className="mt-7 text-[14.5px] font-medium text-[#111827] hover:text-[#007bff] transition-colors"
        >
          Դեռ գրանցված չե՞ք
        </Link>
      </div>
    </section>
  );
}
