<script setup lang="ts">
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  TransitionRoot,
  TransitionChild,
} from "@headlessui/vue";
import { type Doctor } from "@/utils/types/doctor";

defineProps<{
  doctor: Doctor;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();

const defaultPhoto = "https://cdn-icons-png.flaticon.com/512/1021/1021799.png";
</script>

<template>
  <TransitionRoot :show="isOpen" as="template">
    <Dialog as="div" class="relative z-50" @close="emit('close')">
      <TransitionChild
        as="template"
        enter="ease-out duration-300"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="ease-in duration-200"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-black/30" aria-hidden="true" />
      </TransitionChild>

      <div class="fixed inset-0 flex items-center justify-center p-4">
        <TransitionChild
          as="template"
          enter="ease-out duration-300"
          enter-from="opacity-0 scale-95"
          enter-to="opacity-100 scale-100"
          leave="ease-in duration-200"
          leave-from="opacity-100 scale-100"
          leave-to="opacity-0 scale-95"
        >
          <DialogPanel
            class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
          >
            <div class="justify-center flex">
              <img
                :src="defaultPhoto"
                class="w-48 h-48"
              />
            </div>

            <DialogTitle class="mt-4 text-xl font-semibold text-gray-900">
              {{ doctor.name }}
            </DialogTitle>

            <div class="mt-4 space-y-2 text-gray-600">
              <p>
                <span class="font-medium">Especialidad:</span>
                {{ doctor.specialty }}
              </p>
              <p>
                <span class="font-medium">Dirección:</span>
                {{ doctor.location || "No disponible" }}
              </p>
              <p>
                <span class="font-medium">Teléfono:</span>
                {{ doctor.phone || "No disponible" }}
              </p>
              <p>
                <span class="font-medium">Costo de cita:</span>
                {{ doctor.fee || "No disponible" }}
              </p>
              <p>
                <span class="font-medium">Horario:</span>
                {{ doctor.schedule || "No disponible" }}
              </p>
            </div>

            <button
              type="button"
              class="mt-6 w-full inline-flex justify-center rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              @click="emit('close')"
            >
              Cerrar
            </button>
          </DialogPanel>
        </TransitionChild>
      </div>
    </Dialog>
  </TransitionRoot>
</template>
