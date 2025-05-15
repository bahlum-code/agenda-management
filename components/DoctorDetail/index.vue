<script setup lang="ts">
import { ref, onMounted, defineProps, defineEmits, watch } from 'vue';
import { useDoctorsStore } from '@/store/doctors';

const props = defineProps<{
  doctorId: number;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void
}>();

const doctorsStore = useDoctorsStore();
const loading = ref(true);
const error = ref<string | null>(null);

const loadDoctorDetails = async () => {
  if (!props.doctorId) return;
  
  loading.value = true;
  error.value = null;
  
  try {
    await doctorsStore.getDoctorById(props.doctorId);
  } catch (err) {
    error.value = "No se pudo cargar la información del doctor";
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  if (props.isOpen && props.doctorId) {
    loadDoctorDetails();
  }
  
  
  return () => {
    document.removeEventListener('keydown', handleKeyDown);
  };
});

watch(
  () => [props.doctorId, props.isOpen],
  ([newId, newIsOpen]) => {
    if (newIsOpen && newId) {
      loadDoctorDetails();
    }
  }
);

const close = () => {
  emit('close');
};

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.isOpen) {
    close();
  }
};

const handleBackdropClick = (event: MouseEvent) => {
  if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
    close();
  }
};

const translateDay = (day: string): string => {
  const translations: Record<string, string> = {
    'Monday': 'Lunes',
    'Tuesday': 'Martes',
    'Wednesday': 'Miércoles',
    'Thursday': 'Jueves',
    'Friday': 'Viernes',
    'Saturday': 'Sábado',
    'Sunday': 'Domingo'
  };
  
  return translations[day] || day;
};

const formatTime = (time: string): string => {
  if (!time) return '';
  
  const timeParts = time.split(':');
  const hours = parseInt(timeParts[0], 10);
  const minutes = timeParts[1];
  
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
  
  return `${formattedHours}:${minutes} ${ampm}`;
};
</script>

<template>
  <Transition name="modal">
    <div 
      v-if="isOpen" 
      class="fixed inset-0 z-50 overflow-auto bg-black bg-opacity-50 flex items-center justify-center modal-backdrop"
      @click="handleBackdropClick"
    >
      <div class="bg-white rounded-lg max-w-[800px] w-full mx-4 my-8 p-6 shadow-xl relative transform transition-all">
        <button 
          @click="close" 
          class="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          aria-label="Cerrar"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        
        <div v-if="loading" class="flex justify-center py-10">
          <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
        
        <div v-else-if="error" class="text-red-500 text-center py-10">
          {{ error }}
        </div>
        
        <div v-else-if="doctorsStore.selectedDoctor" class="pt-4">
          <div class="flex flex-col md:flex-row gap-6 mb-6">
            <div class="md:w-1/3">
              <img 
                src="https://example.com/doctor-placeholder.jpg" 
                alt="Doctor profile"
                class="w-full h-auto rounded-lg object-cover aspect-square"
              >
            </div>
            
            <div class="md:w-2/3">
              <h2 class="text-2xl font-bold text-gray-900">
                {{ doctorsStore.selectedDoctor.fullName }}
              </h2>
              
              <div class="mt-4 space-y-3">
                <p class="text-lg text-gray-600">
                  <span class="font-semibold">Especialidad:</span> 
                  {{ doctorsStore.selectedDoctor.specialty }}
                </p>
                
                <p v-if="doctorsStore.selectedDoctor.specialtyDetails?.description" class="text-gray-600">
                  {{ doctorsStore.selectedDoctor.specialtyDetails.description }}
                </p>
                
                <p class="text-gray-600">
                  <span class="font-semibold">Dirección:</span> 
                  {{ doctorsStore.selectedDoctor.clinicAddress }}
                </p>
                
                <p class="text-gray-600">
                  <span class="font-semibold">Correo electrónico:</span> 
                  {{ doctorsStore.selectedDoctor.contactInfo.email }}
                </p>
                
                <p class="text-gray-600">
                  <span class="font-semibold">Teléfono:</span> 
                  {{ doctorsStore.selectedDoctor.contactInfo.phoneNumber }}
                </p>
                
                <p class="text-gray-600">
                  <span class="font-semibold">Licencia médica:</span> 
                  {{ doctorsStore.selectedDoctor.licenseNumber }}
                </p>
                
                <p v-if="doctorsStore.selectedDoctor.appointmentCost" class="text-gray-600">
                  <span class="font-semibold">Costo de consulta:</span> 
                  ${{ doctorsStore.selectedDoctor.appointmentCost }}
                </p>
              </div>
            </div>
          </div>
          
          <!-- Horarios disponibles a ancho completo -->
          <div v-if="doctorsStore.selectedDoctor.availability && doctorsStore.selectedDoctor.availability.length > 0" class="mt-6 w-full">
            <h3 class="text-lg font-semibold text-gray-900 mb-3">Horarios disponibles:</h3>
            <div class="bg-gray-50 p-4 rounded-lg shadow-sm">
              <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                <div 
                  v-for="availabilityItem in doctorsStore.selectedDoctor.availability" 
                  :key="availabilityItem.id"
                  class="bg-white p-3 rounded border border-gray-200 shadow-sm"
                  :class="{'opacity-50': !availabilityItem.isAvailable}"
                >
                  <div class="font-medium text-indigo-600">{{ translateDay(availabilityItem.day) }}</div>
                  <div class="text-gray-600 text-sm">
                    {{ formatTime(availabilityItem.startTime) }} - {{ formatTime(availabilityItem.endTime) }}
                  </div>
                  <div v-if="!availabilityItem.isAvailable" class="text-red-500 text-xs mt-1">No disponible</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else class="text-center py-10 text-gray-500">
          No se encontró información del doctor
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-enter-active, .modal-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.modal-enter-from, .modal-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.modal-enter-to, .modal-leave-from {
  opacity: 1;
  transform: scale(1);
}
</style> 