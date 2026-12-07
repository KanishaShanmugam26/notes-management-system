import { createRouter, createWebHistory } from 'vue-router';
import DashboardView from './views/DashboardView.vue';
import NotesView from './views/NotesView.vue';
import NoteFormView from './views/NoteFormView.vue';
import NoteDetailView from './views/NoteDetailView.vue';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/notes', name: 'notes', component: NotesView },
    // "new" must come before ":id" or it would be read as an id
    { path: '/notes/new', name: 'note-new', component: NoteFormView },
    { path: '/notes/:id', name: 'note-detail', component: NoteDetailView },
    { path: '/notes/:id/edit', name: 'note-edit', component: NoteFormView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
});
