export const formatRupiah = (value) => `Rp. ${new Intl.NumberFormat('id-ID').format(Number(value) || 0)}`;

export function formatDate(value) {
  if (!value) return '-';
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value));
}

/** Nilai untuk <input type="date"> berdasarkan zona waktu lokal (bukan UTC). */
export function toInputDate(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Backend lama menyimpan facilities sebagai string JSON; backend baru bisa mengirim array. */
export function parseFacilities(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const onlyDigits = (value) => String(value ?? '').replace(/\D/g, '');
