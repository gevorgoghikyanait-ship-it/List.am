import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useVerificationStore = create(
  persist(
    (set, get) => ({
      status: "unverified", // "unverified" | "pending" | "verified"
      formData: {
        fullName: "",
        phone: "",
        email: "",
        docType: "id_card", // "id_card" | "passport"
        docNumber: "",
        agreed: false,
      },
      submittedAt: null,

      updateFormData: (patch) =>
        set((state) => ({
          formData: { ...state.formData, ...patch },
        })),

      submitVerification: () => {
        const { formData } = get();
        if (!formData.fullName.trim() || !formData.phone.trim() || !formData.docNumber.trim()) {
          return false;
        }
        set({
          status: "verified",
          submittedAt: new Date().toISOString(),
        });
        return true;
      },

      setPending: () => set({ status: "pending" }),

      resetVerification: () =>
        set({
          status: "unverified",
          submittedAt: null,
          formData: {
            fullName: "",
            phone: "",
            email: "",
            docType: "id_card",
            docNumber: "",
            agreed: false,
          },
        }),
    }),
    {
      name: "list-am-verification",
    }
  )
);
