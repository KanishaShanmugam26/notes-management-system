<script setup>
import AppIcon from './AppIcon.vue';
import { useToast } from '../composables/useToast.js';
const { toasts, dismiss } = useToast();
</script>

<template>
  <div class="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2" aria-live="polite">
    <TransitionGroup enter-active-class="transition duration-200" enter-from-class="translate-y-2 opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <div
        v-for="t in toasts" :key="t.id"
        class="card pointer-events-auto flex items-start gap-3 p-3.5 text-sm"
        :class="t.type === 'error' ? 'border-red-200' : 'border-emerald-200'"
      >
        <AppIcon :name="t.type === 'error' ? 'alert' : 'check'" :class="t.type === 'error' ? 'text-red-600' : 'text-emerald-600'" />
        <p class="flex-1 text-slate-700">{{ t.message }}</p>
        <button class="text-slate-400 hover:text-slate-600" aria-label="Dismiss" @click="dismiss(t.id)"><AppIcon name="x" :size="16" /></button>
      </div>
    </TransitionGroup>
  </div>
</template>
