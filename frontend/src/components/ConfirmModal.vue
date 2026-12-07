<script setup>
import { onMounted, onUnmounted } from 'vue';
const props = defineProps({
  open: Boolean, title: String, message: String,
  confirmText: { type: String, default: 'Delete' }, busy: Boolean,
});
const emit = defineEmits(['confirm', 'cancel']);

// Pressing Escape closes the dialog (only while it is open)
const onKey = (e) => { if (e.key === 'Escape' && props.open && !props.busy) emit('cancel'); };
onMounted(() => window.addEventListener('keydown', onKey));
onUnmounted(() => window.removeEventListener('keydown', onKey));
</script>

<template>
  <Transition enter-active-class="transition duration-150" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
    <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div class="absolute inset-0 bg-slate-900/40" @click="$emit('cancel')"></div>
      <div class="card relative w-full max-w-sm p-6">
        <h2 class="text-base font-semibold text-slate-900">{{ title }}</h2>
        <p class="mt-2 text-sm text-slate-500">{{ message }}</p>
        <div class="mt-6 flex justify-end gap-2">
          <button class="btn-secondary" :disabled="busy" @click="$emit('cancel')">Cancel</button>
          <button class="btn-danger" :disabled="busy" @click="$emit('confirm')">
            {{ busy ? 'Deleting…' : confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
