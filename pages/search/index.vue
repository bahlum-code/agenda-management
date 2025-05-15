<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { useDoctorsStore } from "@/store/doctors";
import { type User as Doctor } from "@/utils/types/user";
import DoctorDetail from '@/components/DoctorDetail/index.vue';

const doctorsStore = useDoctorsStore();

const searchQuery = ref("");
const currentPage = ref(1);
const itemsPerPage = ref(10);
const isLoading = ref(false);
const debounceTimeout = ref<NodeJS.Timeout | null>(null);
const selectedDoctorId = ref<number | null>(null);
const isDoctorDetailOpen = ref(false);

interface DoctorSearchResult extends Doctor {
  appointmentCost?: number;
  Specialty?: {
    id: number;
    name: string;
    description: string;
  };
}

const formatDoctorForDisplay = (doctor: DoctorSearchResult) => {
  return {
    id: doctor.id,
    name: `${doctor.firstName} ${doctor.lastName}`,
    specialty: doctor.specialty || (doctor.Specialty?.name || ""),
    location: doctor.clinicAddress,
    rating: 4,
    reviewCount: 0,
    imageSrc: "https://example.com/doctor-placeholder.jpg",
    imageAlt: `${doctor.firstName} ${doctor.lastName}`,
    fee: doctor.appointmentCost ? `$${doctor.appointmentCost}` : "Consultar",
    href: `#/doctor/${doctor.id}`,
  };
};

const displayDoctors = computed(() => {
  if (!doctorsStore.searchResults.items || doctorsStore.searchResults.items.length === 0) {
    return [];
  }
  return doctorsStore.searchResults.items.map(formatDoctorForDisplay);
});

watch(searchQuery, (newQuery) => {
  if (debounceTimeout.value) {
    clearTimeout(debounceTimeout.value);
  }
  
  if (newQuery.length >= 3) {
    debounceTimeout.value = setTimeout(() => {
      performSearch();
    }, 300);
  }
});

onMounted(async () => {
  if (searchQuery.value) {
    await performSearch();
  }
});

const performSearch = async () => {
  if (searchQuery.value.length < 3) return;
  
  isLoading.value = true;
  try {
    await doctorsStore.searchDoctors(searchQuery.value, currentPage.value, itemsPerPage.value);
  } catch (error) {
    console.error("Error searching doctors:", error);
  } finally {
    isLoading.value = false;
  }
};

const onSearch = async (form: { searchQuery: string }) => {
  searchQuery.value = form.searchQuery;
  currentPage.value = 1;
  await performSearch();
};

const onInputChange = (value: string) => {
  searchQuery.value = value;
};

const changePage = async (page: number) => {
  currentPage.value = page;
  await performSearch();
};

const handleViewDoctorDetails = (doctorId: number) => {
  selectedDoctorId.value = doctorId;
  isDoctorDetailOpen.value = true;
};

const closeDoctorDetail = () => {
  isDoctorDetailOpen.value = false;
};
</script>

<template>
  <div class="bg-gray-900 min-h-screen">
    <LandingHeader />
    
    <SearchInput 
      :doctorsCount="doctorsStore.searchResults?.totalItems || 0" 
      @search="onSearch"
      @input="onInputChange"
    />
    
    <div v-if="isLoading" class="flex justify-center py-12">
      <div 
      class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
    </div>
    
    <div v-else>
      <SearchResult :doctors="displayDoctors" @viewDetails="handleViewDoctorDetails" />
      
      <div v-if="doctorsStore.searchResults?.totalPages > 1" class="flex justify-center py-6">
        <nav class="inline-flex rounded-md shadow">
          <button 
            v-for="page in doctorsStore.searchResults.totalPages" 
            :key="page"
            :class="[
              'px-4 py-2 text-sm font-medium',
              page === currentPage 
                ? 'bg-indigo-500 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-50'
            ]"
            @click="changePage(page)"
          >
            {{ page }}
          </button>
        </nav>
      </div>
      
      <div 
        v-if="!isLoading && searchQuery && (!displayDoctors.length)" 
        class="text-center py-12 text-gray-300"
      >
        No se encontraron médicos que coincidan con "{{ searchQuery }}"
      </div>
    </div>
    
    <DoctorDetail 
      v-if="selectedDoctorId" 
      :doctorId="selectedDoctorId" 
      :isOpen="isDoctorDetailOpen"
      @close="closeDoctorDetail"
    />
  </div>
</template>
