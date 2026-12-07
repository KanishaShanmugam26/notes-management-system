<script setup>
import { computed, onMounted } from 'vue';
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

onMounted(fetchNotes);

const total = computed(() => notes.value.length);

// Notes created or edited in the last 7 days
const thisWeek = computed(() => {
  const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return notes.value.filter((n) => new Date(n.updated_at).getTime() >= cutoff).length;
});

// Six most recently created or updated notes
const recent = computed(() =>
  [...notes.value].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)).slice(0, 6)
);

const greeting = computed(() => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
});
</script>

<template>
  <div>
    <header class="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{{ greeting }}</h1>
        <p class="mt-1 text-slate-500">Here's what's in your notes today.</p>
      </div>
      <router-link to="/notes/new" class="btn-primary hidden sm:inline-flex"><AppIcon name="plus" :size="16" /> New note</router-link>
    </header>

    <LoadingSpinner v-if="loading && !notes.length">Loading your notes…</LoadingSpinner>
    <ErrorState v-else-if="error" :message="error" @retry="fetchNotes" />

    <template v-else>
      <section class="mb-10 grid grid-cols-2 gap-4" aria-label="Summary">
        <div class="card p-5">
          <p class="text-sm text-slate-500">Total notes</p>
          <p class="mt-1 text-3xl font-semibold text-slate-900">{{ total }}</p>
        </div>
        <div class="card p-5">
          <p class="text-sm text-slate-500">Active in the last 7 days</p>
          <p class="mt-1 text-3xl font-semibold text-slate-900">{{ thisWeek }}</p>
        </div>
      </section>

      <EmptyState
        v-if="!total" title="No notes yet"
        text="Write your first note and it will show up here, saved to the database."
      />

      <section v-else>
        <div class="mb-4 flex items-center justify-between">
          <h2 class="text-lg font-semibold text-slate-900">Recent notes</h2>
          <router-link to="/notes" class="text-sm font-medium text-indigo-600 hover:text-indigo-700">View all</router-link>
        </div>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <NoteCard v-for="n in recent" :key="n.id" :note="n" @delete="del.request" />
        </div>
      </section>
    </template>

    <ConfirmModal
      :open="!!del.pending.value" title="Delete this note?"
      :message="del.pending.value ? `“${del.pending.value.title}” will be permanently deleted.` : ''"
      :busy="del.deleting.value" @cancel="del.cancel" @confirm="del.confirm"
    />
  </div>
</template>
