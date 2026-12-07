<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import ConfirmModal from '../components/ConfirmModal.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import AppIcon from '../components/AppIcon.vue';
import api from '../services/api.js';
import { formatDateTime } from '../utils/format.js';
import { useDeleteConfirm } from '../composables/useDeleteConfirm.js';

const route = useRoute();
const router = useRouter();
const note = ref(null);
const loading = ref(true);
const error = ref('');

// After deleting, go back to the list
const del = useDeleteConfirm(() => router.push('/notes'));

onMounted(async () => {
  try {
    note.value = await api.getNote(route.params.id); // GET /api/notes/:id
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div>
    <router-link to="/notes" class="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800">
      <AppIcon name="back" :size="16" /> All notes
    </router-link>

    <LoadingSpinner v-if="loading" />

    <div v-else-if="error" class="card px-6 py-12 text-center">
      <h1 class="font-semibold text-slate-900">Note not found</h1>
      <p class="mt-1 text-sm text-slate-500">{{ error }}</p>
      <router-link to="/notes" class="btn-secondary mt-5">Back to all notes</router-link>
    </div>

    <article v-else class="card p-6 sm:p-8">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <h1 class="min-w-0 break-words text-2xl font-semibold tracking-tight text-slate-900">{{ note.title }}</h1>
        <div class="flex gap-2">
          <router-link :to="`/notes/${note.id}/edit`" class="btn-secondary"><AppIcon name="edit" :size="16" /> Edit</router-link>
          <button class="btn-secondary text-red-600 hover:bg-red-50" @click="del.request(note)">
            <AppIcon name="trash" :size="16" /> Delete
          </button>
        </div>
      </div>
      <p class="mt-2 text-xs text-slate-400">
        Created {{ formatDateTime(note.created_at) }} · Last updated {{ formatDateTime(note.updated_at) }}
      </p>
      <!-- {{ }} escapes HTML, and whitespace-pre-wrap keeps the user's line breaks -->
      <div class="mt-6 max-w-prose whitespace-pre-wrap break-words leading-relaxed text-slate-700">{{ note.content }}</div>
    </article>

    <ConfirmModal
      :open="!!del.pending.value" title="Delete this note?"
      :message="del.pending.value ? `“${del.pending.value.title}” will be permanently deleted.` : ''"
      :busy="del.deleting.value" @cancel="del.cancel" @confirm="del.confirm"
    />
  </div>
</template>
