import { ref } from 'vue';

const toasts = ref([]);
let nextId = 1;

export function useToast() {
  function show(message, type = 'success') {
    const id = nextId++;
    toasts.value.push({ id, message, type });
    setTimeout(() => dismiss(id), 4000);
  }
  function dismiss(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }
  return {
    toasts,
    dismiss,
    success: (m) => show(m, 'success'),
    error: (m) => show(m, 'error'),
  };
}
