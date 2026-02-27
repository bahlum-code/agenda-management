<script setup lang="ts">
import { ref } from "vue";
import { useSearchStore } from "../../store/search";

const searchStore = useSearchStore();
const hasSearched = ref(false);

const onSearch = async (form: { searchQuery: string }) => {
  hasSearched.value = true;
  await searchStore.fetchSearch(form.searchQuery);
};
</script>

<template>
  <div class="bg-gray-900 min-h-screen">
    
    <!-- Header -->
    <LandingHeader />

    <!-- SearchForm -->
    <SearchInput
      :doctors-count="searchStore.total"
      @search="onSearch"
    />

    <!-- Loading -->
    <div
      v-if="searchStore.isLoading"
      class="bg-white py-12 text-center text-gray-500"
    >
      Buscando...
    </div>

    <!-- Sin resultados -->
    <div
      v-else-if="hasSearched && searchStore.total === 0"
      class="bg-white py-12 text-center text-gray-500"
    >
      No se encontraron doctores.
    </div>

    <!-- Resultados -->
    <SearchResult
      v-else-if="searchStore.total > 0"
      :doctors="searchStore.results"
    />

    <!-- Modal -->
    <DoctorModal
      v-if="searchStore.selectedDoctor"
      :doctor="searchStore.selectedDoctor"
      @close="searchStore.clearSelectedDoctor()"
    />
  </div>
</template>