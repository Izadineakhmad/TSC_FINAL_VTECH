import Swal from 'sweetalert2';

/** Dialog konfirmasi -> Promise<boolean> */
export async function confirmDialog({ title, text, confirmText = 'Ya', cancelText = 'Batal', confirmColor = '#22C55E' }) {
  const result = await Swal.fire({
    icon: 'question',
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    confirmButtonColor: confirmColor,
    cancelButtonColor: '#EF4444',
  });
  return result.isConfirmed;
}

export const successAlert = (title, text) =>
  Swal.fire({ icon: 'success', title, text, confirmButtonColor: '#00c950' });

export const errorAlert = (title, text) =>
  Swal.fire({ icon: 'error', title, text, confirmButtonColor: '#fb2c36' });

/**
 * Pola yang berulang: konfirmasi -> hapus -> notifikasi sukses -> aksi lanjutan.
 * `onDelete` adalah fungsi biasa (sinkronus), mis. () => deleteRoom(room.id)
 */
export async function deleteWithConfirm({ title, onDelete, successTitle = 'Berhasil dihapus', onDone }) {
  const ok = await confirmDialog({ title, confirmText: 'Hapus', confirmColor: '#EF4444' });
  if (!ok) return;

  onDelete();
  await successAlert(successTitle);
  onDone?.();
}
