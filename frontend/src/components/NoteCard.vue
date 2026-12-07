<script setup>
import AppIcon from './AppIcon.vue';
import { formatDate, preview } from '../utils/format.js';
defineProps({ note: { type: Object, required: true } });
defineEmits(['delete']);
</script>

<template>
  <article class="card group flex flex-col p-5 transition-shadow hover:shadow-md">
    <router-link :to="`/notes/${note.id}`" class="flex-1">
      <h3 class="line-clamp-1 font-semibold text-slate-900 group-hover:text-indigo-600">{{ note.title }}</h3>
      <p class="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">{{ preview(note.content) }}</p>
    </router-link>

    <div class="mt-4 flex items-end justify-between gap-2 border-t border-slate-100 pt-3">
      <dl class="text-xs text-slate-400">
        <div>Created {{ formatDate(note.created_at) }}</div>
        <div>Updated {{ formatDate(note.updated_at) }}</div>
      </dl>
      <div class="flex gap-1">
        <router-link
          :to="`/notes/${note.id}/edit`" aria-label="Edit note"
          class="rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-indigo-600"
        ><AppIcon name="edit" :size="16" /></router-link>
        <button
          aria-label="Delete note" class="rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
          @click="$emit('delete', note)"
        ><AppIcon name="trash" :size="16" /></button>
      </div>
    </div>
  </article>
</template>
