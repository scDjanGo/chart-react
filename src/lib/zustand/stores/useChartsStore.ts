import { create } from "zustand";
import type { typeChart } from "../../../types/types";
import type { storeState } from "./../../../types/interface";

interface StoreType extends storeState<typeChart> {
  setChartsData: (data: typeChart[] | string) => void;
}

const useChartStore = create<StoreType>((set, get) => ({
  data: null,
  status: "loading",
  error: null,
  fetchData: async function () {
    try {
      set({ status: "loading", error: null });

      const response = await fetch(
        `https://stage.invest-era.ru/api/shareholders/SBER/`
      );
      const data = await response.json();

      set({ status: "fulfilled", error: null, data: data });
    } catch (err) {
      console.log(err);
      set({ status: "rejected", error: "Ошибка при получении данных" });
    }
  },
  setChartsData: (data) => {
    set({ status: "loading", error: null });
    if (typeof data !== "string") {
      set({ status: "fulfilled", error: null, data: data });
    } else {
      set({ status: "rejected", error: "Ошибка при получении данных" });
    }
  },
}));

export { useChartStore };
