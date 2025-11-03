import { create } from "zustand";
import { getPanchayathCount } from "../api/panchayathApi";

const usePanchayathStore = create((set, get) => ({
  panchayathData: [],
  loading: false,
  error: null,

  fetchPanchayathData: async () => {
    set({ loading: true, error: null });
    try {
      const res = await getPanchayathCount();
      // Assuming the API returns data in res.data
      set({ panchayathData: res.data });
    } catch (err) {
      set({ error: err.message || "Unable to load Panchayath data" });
    } finally {
      set({ loading: false });
    }
  },
}));

export default usePanchayathStore;
