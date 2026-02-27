import { defineStore } from "pinia";
import axios from "axios";
import type { Doctor } from "../utils/types/doctor";
export type { Doctor };

export const useSearchStore  = defineStore("search", {
  state: () => ({
    results: [] as Doctor[],
    total: 0,
    isLoading: false,
    error: null as string | null,
    selectedDoctor: null as Doctor | null,
  }),

  getters: {
    getResults: (state) => state.results,
    getTotal: (state) => state.total,
    getSelectedDoctor: (state) => state.selectedDoctor,
  },

  actions: {
    async fetchSearch(query: string) {
      this.isLoading = true;
      this.error = null;

      const config = useRuntimeConfig();
      const baseURL = config.public.apiUrl || "http://localhost:4000";


      return axios
        .get(`${baseURL}/search/${query}`)
        .then((response) => {
          console.log("Respuesta:", response.data);
          this.results = response.data.data;
          this.total = response.data.total;
          return response.data;
        })
        .catch((error) => {
          console.log("Error:", error.message);
          this.error = error.message;
          this.results = [];
          this.total = 0;
          return Promise.reject(error);
        })
        .finally(() => {
          this.isLoading = false;
        });
    },

    selectDoctor(doctor: Doctor) {
      this.selectedDoctor = doctor;
    },

    clearSelectedDoctor() {
      this.selectedDoctor = null;
    },
  },
});