<script setup lang="ts">
import { useSearchStore } from "../../store/search";
import type { Doctor } from "../../store/search";

defineProps<{ doctor: Doctor }>();

const searchStore = useSearchStore();
</script>

<template>
  <div
    class="bg-white rounded-2xl shadow p-6 flex flex-col items-center text-center cursor-pointer hover:shadow-md transition"
    @click="searchStore.selectDoctor(doctor)"
  >
    <div
      class="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-10 h-10 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="1"
          d="M5.121 17.804A9 9 0 1118.88 6.196M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    </div>

    <h3 class="text-lg font-bold text-gray-900">
      Dr. {{ doctor.firstName }} {{ doctor.lastName }}
    </h3>

    <p class="text-sm text-gray-500 mt-1">
      {{ doctor.Specialty?.specialtyName || doctor.specialty }}
    </p>

    <button class="mt-4 text-sm text-indigo-500 hover:underline">
      Ver más detalles
    </button>
  </div>
</template>