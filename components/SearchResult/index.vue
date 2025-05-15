<script setup lang="ts">
interface Doctor {
  id: number;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  reviewCount: number;
  imageSrc: string;
  imageAlt: string;
  fee: string;
  href: string;
}

defineProps<{
  doctors: Doctor[];
}>();

const emit = defineEmits<{
  (e: 'viewDetails', doctorId: number): void
}>();

const handleViewDetails = (doctorId: number) => {
  emit('viewDetails', doctorId);
};
</script>

<template>
  <section>
    <div class="bg-white py-12">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 class="text-3xl font-bold tracking-tight text-gray-900">
          Resultados de Búsqueda
        </h2>
        <div class="mt-8 grid gap-8 lg:grid-cols-3">
          <div
            v-for="doctor in doctors"
            :key="doctor.id"
            class="bg-white shadow-lg rounded-lg overflow-hidden"
          >
            <SearchCard 
              :doctor="doctor" 
              @viewDetails="handleViewDetails"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
