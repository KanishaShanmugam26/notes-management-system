<script setup>
import AppIcon from './AppIcon.vue';
defineEmits(['navigate']);
const links = [
  { to: '/', label: 'Dashboard', icon: 'grid', exact: true },
  { to: '/notes', label: 'All notes', icon: 'file' },
];
</script>

<template>
  <nav class="flex h-full flex-col gap-1 p-4" aria-label="Main">
    <div class="mb-4 flex items-center gap-2.5 px-2 py-1">
      <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white"><AppIcon name="file" :size="16" /></div>
      <span class="font-semibold tracking-tight text-slate-900">Notes</span>
    </div>

    <router-link to="/notes/new" class="btn-primary mb-3" @click="$emit('navigate')">
      <AppIcon name="plus" :size="16" /> New note
    </router-link>

    <router-link
      v-for="l in links" :key="l.to" :to="l.to" custom v-slot="{ href, navigate, isActive, isExactActive }"
    >
      <a
        :href="href" @click="(e) => { navigate(e); $emit('navigate'); }"
        class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
        :class="(l.exact ? isExactActive : isActive) ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'"
      >
        <AppIcon :name="l.icon" /> {{ l.label }}
      </a>
    </router-link>
  </nav>
</template>
