<script setup>
import AppIcon from './AppIcon.vue';
defineProps({ title: String, text: String, showCreate: { type: Boolean, default: true } });
</script>

<template>
  <div class="card flex flex-col items-center border-dashed px-6 py-14 text-center">
    <div class="mb-4 rounded-2xl bg-indigo-50 p-4 text-indigo-600"><AppIcon name="file" :size="28" /></div>
    <h2 class="text-base font-semibold text-slate-900">{{ title }}</h2>
    <p class="mt-1 max-w-sm text-sm text-slate-500">{{ text }}</p>
    <router-link v-if="showCreate" to="/notes/new" class="btn-primary mt-5">
      <AppIcon name="plus" :size="16" /> Create your first note
    </router-link>
  </div>
</template>
