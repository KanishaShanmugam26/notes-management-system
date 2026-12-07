<script setup>
import { computed, onMounted, ref } from 'vue';
import NoteCard from '../components/NoteCard.vue';
import ConfirmModal from '../components/ConfirmModal.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';
import ErrorState from '../components/ErrorState.vue';
import EmptyState from '../components/EmptyState.vue';
import AppIcon from '../components/AppIcon.vue';
import { useNotes } from '../composables/useNotes.js';
import { useDeleteConfirm } from '../composables/useDeleteConfirm.js';

const { notes, loading, error, fetchNotes } = useNotes();
const del = useDeleteConfirm();

const query = ref('');
const sort = ref('newest');

onMounted(fetchNotes);

// Search + sort run in the browser on the list already loaded from the API
const visible = computed(() => {
  const q = query.value.trim().toLowerCase();
  const filtered = q
    ? notes.value.filter((n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q))
    : [...notes.value];
  filtered.sort((a, b) => {
    const diff = new Date(a.created_at) - new Date(b.created_at) || a.id - b.id;
    return sort.value === 'newest' ? -diff : diff;
  });
  return filtered;
});
</script>

<template>
  <div>
    <header class="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-2xl font-semibold tracking-tight text-slate-900">All notes</h1>
      <router-link to="/notes/new" class="btn-primary"><AppIcon name="plus" :size="16" /> New note</router-link>
    </header>

    <div class="mb-6 flex flex-col gap-3 sm:flex-row">
      <div class="relative flex-1">
        <AppIcon name="search" :size="16" class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input v-model="query" type="search" class="input pl-10" placeholder="Search by title or content" aria-label="Search notes" />
      </div>
      <select v-model="sort" class="input sm:w-44" aria-label="Sort notes">
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
    </div>

    <LoadingSpinner v-if="loading && !notes.length">Loading your notes…</LoadingSpinner>
    <ErrorState v-else-if="error" :message="error" @retry="fetchNotes" />
    <EmptyState v-else-if="!notes.length" title="No notes yet" text="Create a note and it will be saved here." />
    <EmptyState
      v-else-if="!visible.length" :show-create="false" title="No matching notes"
      :text="`Nothing matches “${query}”. Try a different word.`"
    />
    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <NoteCard v-for="n in visible" :key="n.id" :note="n" @delete="del.request" />
    </div>

    <ConfirmModal
      :open="!!del.pending.value" title="Delete this note?"
      :message="del.pending.value ? `“${del.pending.value.title}” will be permanently deleted.` : ''"
      :busy="del.deleting.value" @cancel="del.cancel" @confirm="del.confirm"
    />
  </div>
</template>
