<script setup>
// One form for both creating and editing. The route decides which:
//   /notes/new        -> create
//   /notes/:id/edit   -> edit (fields are pre-filled from the API)
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import AppIcon from '../components/AppIcon.vue';
import api from '../services/api.js';
import { useNotes } from '../composables/useNotes.js';
import { useToast } from '../composables/useToast.js';

const route = useRoute();
const router = useRouter();
const toast = useToast();
const { createNote, updateNote } = useNotes();

const isEdit = computed(() => !!route.params.id);
const form = reactive({ title: '', content: '' });
const errors = reactive({ title: '', content: '' });
const loading = ref(isEdit.value);
const loadError = ref('');
const saving = ref(false);

onMounted(async () => {
  if (!isEdit.value) return;
  try {
    const note = await api.getNote(route.params.id);
    form.title = note.title;
    form.content = note.content;
  } catch (e) {
    loadError.value = e.message;
  } finally {
    loading.value = false;
  }
});

// Client-side validation; the backend validates again as the real safety net
function validate() {
  errors.title = form.title.trim() ? '' : 'Enter a title.';
  errors.content = form.content.trim() ? '' : 'Write some content.';
  if (form.title.trim().length > 200) errors.title = 'Keep the title under 200 characters.';
  return !errors.title && !errors.content;
}

async function submit() {
  if (!validate()) return;
  saving.value = true;
  try {
    const data = { title: form.title.trim(), content: form.content };
    const note = isEdit.value ? await updateNote(route.params.id, data) : await createNote(data);
    toast.success(isEdit.value ? 'Note updated' : 'Note created');
    router.push(`/notes/${note.id}`);
  } catch (e) {
    toast.error(e.message);
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div>
    <router-link :to="isEdit ? `/notes/${route.params.id}` : '/notes'" class="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800">
      <AppIcon name="back" :size="16" /> Back
    </router-link>

    <LoadingSpinner v-if="loading" />

    <div v-else-if="loadError" class="card px-6 py-12 text-center">
      <h1 class="font-semibold text-slate-900">Note not found</h1>
      <p class="mt-1 text-sm text-slate-500">{{ loadError }}</p>
    </div>

    <form v-else class="card space-y-5 p-6 sm:p-8" novalidate @submit.prevent="submit">
      <h1 class="text-2xl font-semibold tracking-tight text-slate-900">{{ isEdit ? 'Edit note' : 'New note' }}</h1>

      <div>
        <label for="title" class="mb-1.5 block text-sm font-medium text-slate-700">Title</label>
        <input id="title" v-model="form.title" class="input" :class="{ 'input-error': errors.title }" maxlength="200" placeholder="Meeting notes, ideas, to-dos…" @input="errors.title = ''" />
        <p v-if="errors.title" class="mt-1.5 text-sm text-red-600">{{ errors.title }}</p>
      </div>

      <div>
        <label for="content" class="mb-1.5 block text-sm font-medium text-slate-700">Content</label>
        <textarea id="content" v-model="form.content" rows="12" class="input resize-y leading-relaxed" :class="{ 'input-error': errors.content }" placeholder="Start writing…" @input="errors.content = ''"></textarea>
        <p v-if="errors.content" class="mt-1.5 text-sm text-red-600">{{ errors.content }}</p>
      </div>

      <div class="flex justify-end gap-2">
        <router-link :to="isEdit ? `/notes/${route.params.id}` : '/notes'" class="btn-secondary">Cancel</router-link>
        <button type="submit" class="btn-primary" :disabled="saving">
          {{ saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create note' }}
        </button>
      </div>
    </form>
  </div>
</template>
