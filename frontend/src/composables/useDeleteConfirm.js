import { ref } from 'vue';
import { useNotes } from './useNotes.js';
import { useToast } from './useToast.js';

export function useDeleteConfirm(onDeleted) {
  const { deleteNote } = useNotes();
  const toast = useToast();
  const pending = ref(null); // the note waiting for confirmation
  const deleting = ref(false);

  const request = (note) => (pending.value = note);
  const cancel = () => (pending.value = null);

  async function confirm() {
    deleting.value = true;
    try {
      await deleteNote(pending.value.id);
      toast.success('Note deleted');
      pending.value = null;
      if (onDeleted) onDeleted();
    } catch (e) {
      toast.error(e.message);
    } finally {
      deleting.value = false;
    }
  }

  return { pending, deleting, request, cancel, confirm };
}
