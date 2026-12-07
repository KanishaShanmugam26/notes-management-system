<script setup>
import AppIcon from './AppIcon.vue';
defineProps({ message: String });
defineEmits(['retry']);
</script>

<template>
  <div class="card flex flex-col items-center px-6 py-12 text-center">
    <div class="mb-3 rounded-full bg-red-50 p-3 text-red-600"><AppIcon name="alert" :size="22" /></div>
    <h2 class="font-semibold text-slate-900">Couldn't load your notes</h2>
    <p class="mt-1 max-w-sm text-sm text-slate-500">{{ message }}</p>
    <button class="btn-secondary mt-5" @click="$emit('retry')">Try again</button>
  </div>
</template>
