<script setup lang="ts">
import { reactive, computed } from "vue";
import useVuelidate from "@vuelidate/core";
import { minLength } from "@vuelidate/validators";

type SearchFormProps = {
  searchQuery: string;
};

defineProps<{ doctorsCount: number }>();

const emit = defineEmits<{ (e: "search", form: SearchFormProps): void }>();

const form = reactive<SearchFormProps>({
  searchQuery: "",
});

const rules = computed(() => ({
  searchQuery: { minLength: minLength(3) },
}));

const v$ = useVuelidate(rules, form);

const handleSubmit = async () => {
  const isValid = await v$.value.$validate();
  if (!isValid) return;

  emit("search", { ...form });
};
</script>

<template>
  <section>
    <!-- Background -->
    <div class="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2830&q=80"
        alt="Background image"
        class="w-full h-full object-cover"
      >
    </div>

    <!-- Content -->
    <div class="relative z-10 flex items-center justify-center min-h-screen py-12 px-6 lg:px-8">
      <div class="text-center">
        <h1 class="text-4xl font-bold text-white sm:text-6xl">
          Encuentra a tu especialista ideal
        </h1>

        <p class="mt-4 text-lg text-gray-300">
          Usa nuestro buscador para encontrar rápidamente a los mejores médicos
          y especialistas según tus necesidades.
        </p>

        <div class="mt-6">
          <form @submit.prevent="handleSubmit">
            <input
              v-model="form.searchQuery"
              type="text"
              placeholder="Buscar por especialidad, ubicación..."
              :class="{ 'border-red-500': v$.searchQuery.$error }"
              class="block w-full px-4 py-2 text-gray-900 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500"
              @input="v$.searchQuery.$touch"
            >

            <div v-if="v$.searchQuery.$error" class="text-red-500 text-xs mt-2">
              <p v-if="v$.searchQuery.minLength.$invalid">
                Debe tener al menos 3 caracteres.
              </p>
            </div>

            <button
              type="submit"
              class="mt-4 inline-block px-6 py-3 text-sm font-semibold text-white bg-indigo-500 rounded-md shadow-sm hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Buscar
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>