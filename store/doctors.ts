import { defineStore } from "pinia";
import axios from "axios";
import { type User as Doctor } from "@/utils/types/user";

//TODO: search for a better way to handle this, Jonthan
const baseURL = process.env.VUE_APP_API_URL || "http://localhost:4000";

interface Availability {
  id: number;
  day: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

interface ContactInfo {
  email: string;
  phoneNumber: string;
}

interface DoctorDetail {
  id: number;
  fullName: string;
  specialty: string;
  specialtyDetails: null | {
    id: number;
    name: string;
    description: string;
  };
  contactInfo: ContactInfo;
  clinicAddress: string;
  licenseNumber: string;
  appointmentCost: string;
  availability: Availability[];
}

export const useDoctorsStore = defineStore("doctors", {
  state: () => ({ 
    doctors: [] as Doctor[],
    searchResults: {
      totalItems: 0,
      items: [] as Doctor[],
      totalPages: 0,
      currentPage: 1
    },
    selectedDoctor: null as DoctorDetail | null
  }),
  getters: {
    getDoctors(state) {
      return state.doctors;
    },
    getSearchResults(state) {
      return state.searchResults;
    },
    getSelectedDoctor(state) {
      return state.selectedDoctor;
    }
  },
  actions: {
    async fetcAllhDoctors() {
      return axios
        .get(`${baseURL}/doctors`)
        .then((response) => {
          this.doctors = response.data;

          return response.data;
        })
        .catch((error) => {
          return Promise.reject(error);
        });
    },

    async searchDoctors(searchQuery: string, page = 1, limit = 10) {
      try {
        const response = await axios.get(
          `${baseURL}/search/${encodeURIComponent(searchQuery)}`, 
          { params: { page, limit } }
        );
        
        this.searchResults = response.data;
        return response.data;
      } catch (error) {
        console.error("Error searching doctors:", error);
        return Promise.reject(error);
      }
    },

    async getDoctorById(doctorId: number) {
      try {
        const response = await axios.get(`${baseURL}/search/doctor/${doctorId}`);
        
        this.selectedDoctor = response.data;
        return response.data;
      } catch (error) {
        console.error(`Error fetching doctor with ID ${doctorId}:`, error);
        this.selectedDoctor = null;
        return Promise.reject(error);
      }
    }
  },
});
