import { defineStore } from "pinia";
import axios from "axios";
import { type User } from "@/utils/types/user";
import { type Doctor } from "@/utils/types/doctor";

const baseURL = process.env.VUE_APP_API_URL || "http://localhost:4000";

const formatSchedule = (availabilities?: User["DoctorAvailabilities"]): string => {
  if (!availabilities || availabilities.length === 0) return "";

  return availabilities
    .filter((a) => a.isAvailable)
    .map((a) => `${a.dayOfWeek}: ${a.startTime.slice(0, 5)} - ${a.endTime.slice(0, 5)}`)
    .join(" | ");
};

const mapUserToDoctor = (user: User): Doctor => ({
  id: user.id,
  name: `${user.firstName} ${user.lastName}`,
  specialty: user.specialty,
  location: user.clinicAddress,
  rating: 0,
  reviewCount: 0,
  imageSrc: "https://cdn-icons-png.flaticon.com/512/1021/1021799.png",
  imageAlt: `${user.firstName} ${user.lastName}`,
  fee: user.consultationCost ? `$${user.consultationCost}` : "",
  href: `/search/${user.id}`,
  phone: user.phoneNumber,
  schedule: formatSchedule(user.DoctorAvailabilities),
});

export const useSearchStore = defineStore("search", {
  state: () => ({
    results: [] as Doctor[],
    loading: false,
    error: null as string | null,
  }),
  getters: {
    getResults(state) {
      return state.results;
    },
    isLoading(state) {
      return state.loading;
    },
    getError(state) {
      return state.error;
    },
  },
  actions: {
    async fetchSearch(query: string) {
      this.loading = true;
      this.error = null;

      try {
        const response = await axios.get<User[]>(`${baseURL}/search/${query}`);
        this.results = response.data.map(mapUserToDoctor);
        return this.results;
      } catch (error: unknown) {
        this.error = error instanceof Error ? error.message : "Error al buscar doctores";
        return Promise.reject(error);
      } finally {
        this.loading = false;
      }
    },
  },
});
