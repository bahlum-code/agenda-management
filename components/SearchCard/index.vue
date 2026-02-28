<script setup lang="ts">
import { ref } from 'vue';
import { type Doctor } from "@/utils/types/doctor";

defineProps<{
  doctor: Doctor;
}>();

const isModalOpen = ref(false);

const openModal = () => {
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
};

const defaultPhoto = "https://cdn-icons-png.flaticon.com/512/1021/1021799.png";
</script>

<template>
  <div>
    <div class="justify-center flex">
      <img
        :src="defaultPhoto || doctor.imageSrc"
        class="w-48 h-48"
      />
    </div>
    <div class="p-6">
      <h3 class="text-xl font-semibold text-gray-900">
        {{ doctor.name }}
      </h3>
      <p class="mt-2 text-gray-600">{{ doctor.specialty }}</p>
      <button
        type="button"
        class="block mt-4 text-indigo-500 hover:underline cursor-pointer"
        @click="openModal"
      >
        Ver más detalles
      </button>
    </div>

    <DoctorInfo
      :doctor="doctor"
      :isOpen="isModalOpen"
      @close="closeModal"
    />
  </div>
</template>

<style scoped></style>
