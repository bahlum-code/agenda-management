<script setup lang="ts">
import type { Doctor } from "../../store/search";

defineProps<{ doctor: Doctor }>();
defineEmits<{ (e: "close"): void }>();
</script>

<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    @click.self="$emit('close')"
  >
    <div
      class="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full mx-4 relative"
    >
      <button
        class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none"
        @click="$emit('close')"
      >
        ×
      </button>

      <div class="flex justify-center mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          class="w-28 h-28"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="50" cy="28" r="14" />
          <path d="M25 90 Q25 60 38 55 L50 60 L62 55 Q75 60 75 90" />
          <path d="M46 55 L50 65 L54 55" />
          <path
            d="M36 58 Q30 65 30 74 Q30 82 38 82 Q46 82 46 74 L46 70"
          />
          <circle
            cx="46"
            cy="70"
            r="3"
            fill="currentColor"
            stroke="none"
          />
          <path d="M46 58 Q44 63 46 66" />
        </svg>
      </div>

      <!-- Datos -->
      <div class="space-y-2 text-gray-700 text-sm">
        <h3 class="text-xl font-bold text-gray-900">
          Dr. {{ doctor.firstName }} {{ doctor.lastName }}
        </h3>

        <p>
          {{ doctor.Specialty?.specialtyName || doctor.specialty }}
        </p>

        <p>
          {{ doctor.clinicAddress || "N/A" }}
        </p>

        <p>
          Teléfono: {{ doctor.phoneNumber || "N/A" }}
        </p>

        <p>
          Costo de la cita:
          ${{ doctor.DoctorBillings?.[0]?.totalAmount ?? "N/A" }}
        </p>

        <div v-if="doctor.DoctorAvailabilities?.length">
          <p class="font-medium text-gray-900 mb-2">
            Horarios:
          </p>

          <ul class="space-y-1">
            <li
              v-for="avail in doctor.DoctorAvailabilities.filter(a => a.isAvailable)"
              :key="avail.id"
              class="flex justify-between text-sm text-gray-600 border-b border-gray-100 pb-1"
            >
              <span class="capitalize w-24">
                {{ avail.dayOfWeek }}
              </span>

              <span>
                {{ avail.startTime.slice(0, 5) }} -
                {{ avail.endTime.slice(0, 5) }}
              </span>
            </li>
          </ul>
        </div>

        <p v-else class="text-gray-400 italic text-sm">
          Sin horarios registrados.
        </p>
      </div>
    </div>
  </div>
</template>