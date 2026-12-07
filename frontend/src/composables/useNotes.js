// Shared notes state. Because the refs live outside the function, every view
// sees the same list, so a delete on one page updates the dashboard instantly.
import { ref } from 'vue';
import api from '../services/api.js';

const notes = ref([]);
const loading = ref(false);
const error = ref('');

export function useNotes() {
  async function fetchNotes() {
    loading.value = true;
    error.value = '';
    try {
      notes.value = await api.getNotes();
    } catch (e) {
      error.value = e.message;
    } finally {
      loading.value = false;
    }
  }

  // The functions below let errors bubble up so the calling form can show a toast
  async function createNote(data) {
    const note = await api.createNote(data);
    notes.value = [note, ...notes.value];
    return note;
  }

  async function updateNote(id, data) {
    const note = await api.updateNote(id, data);
    notes.value = notes.value.map((n) => (n.id === note.id ? note : n));
    return note;
  }

  async function deleteNote(id) {
    await api.deleteNote(id);
    notes.value = notes.value.filter((n) => n.id !== id);
  }

  return { notes, loading, error, fetchNotes, createNote, updateNote, deleteNote };
}
