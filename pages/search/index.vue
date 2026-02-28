<script setup lang="ts">
import { ref, computed } from "vue";
import { useSearchStore } from "@/store/search";
import { type Doctor } from "@/utils/types/doctor";

const searchStore = useSearchStore();

const searchQuery = ref("");
const hasSearched = ref(false);
const doctors = ref<Doctor[]>([
  {
    id: 1,
    name: "Dr. John Doe",
    specialty: "Cardiologist",
    location: "New York, NY",
    rating: 5,
    reviewCount: 38,
    imageSrc: "https://example.com/doctor1.jpg",
    imageAlt: "Dr. John Doe",
    fee: "$100",
    href: "#",
    phone: "(212) 555-0101",
    schedule: "Lunes a Viernes, 8:00 AM - 5:00 PM",
  },
  {
    id: 2,
    name: "Dr. Jane Smith",
    specialty: "Dermatologist",
    location: "Los Angeles, CA",
    rating: 4,
    reviewCount: 22,
    imageSrc: "https://example.com/doctor2.jpg",
    imageAlt: "Dr. Jane Smith",
    fee: "$150",
    href: "#",
    phone: "(310) 555-0102",
    schedule: "Lunes a Jueves, 9:00 AM - 4:00 PM",
  },
  {
    id: 3,
    name: "Dr. Sarah Johnson",
    specialty: "Pediatrician",
    location: "Chicago, IL",
    rating: 4,
    reviewCount: 30,
    imageSrc: "https://example.com/doctor3.jpg",
    imageAlt: "Dr. Sarah Johnson",
    fee: "$120",
    href: "#",
    phone: "(312) 555-0103",
    schedule: "Lunes a Viernes, 10:00 AM - 6:00 PM",
  },
  // More doctors...
]);

const displayedDoctors = computed(() => {
  if (!hasSearched.value) {
    return doctors.value;
  }
  if (searchQuery.value.trim() === "") {
    return doctors.value;
  }
  return searchStore.getResults;
});

const onSearch = async (form: { searchQuery: string }) => {
  searchQuery.value = form.searchQuery;
  hasSearched.value = true;

  if (form.searchQuery.trim() === "") {
    return;
  }

  await searchStore.fetchSearch(form.searchQuery);
};
</script>

<template>
  <div class="bg-gray-900 min-h-screen">
     <!-- Header -->
    <LandingHeader/>
    <!-- SearchForm -->
    <SearchInput @search="onSearch" :doctorsCount="displayedDoctors.length" />
    <div v-if="searchStore.isLoading" class="text-center py-12 text-gray-500 text-lg">
      Cargando...
    </div>
    <div v-else-if="searchStore.getError" class="text-center py-12 text-red-500 text-lg">
      Algo ha salido mal
    </div>
    <!-- Search Results -->
    <SearchResult v-else :doctors="displayedDoctors" />
  </div>
</template>
