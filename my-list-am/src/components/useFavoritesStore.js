import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],

      // Ավելացնել կամ հեռացնել նախընտրածներից
      toggleFavorite: (item) => {
        const exists = get().favorites.some((fav) => fav.id === item.id);
        if (exists) {
          set({
            favorites: get().favorites.filter((fav) => fav.id !== item.id),
          });
        } else {
          set({ favorites: [...get().favorites, item] });
        }
      },

      // Ստուգել՝ արդյոք տվյալ ապրանքը արդեն հավանված է
      isFavorite: (id) => get().favorites.some((fav) => fav.id === id),

      // Հեռացնել մեկ հատ
      removeFavorite: (id) =>
        set({
          favorites: get().favorites.filter((fav) => fav.id !== id),
        }),

      // Մաքրել ամբողջ ցանկը
      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: "list-am-favorites", // localStorage-ի անունը
    }
  )
);
