import seed from '@/data/data.json';
import { HARDCODED_USERS } from '@/context/AuthContext';

/**
 * Semua "backend" ada di sini: baca & tulis localStorage secara langsung (tanpa async).
 * Satu key = satu tabel: 'rooms' dan 'bookings'.
 */

// ---------- helper ----------

export const read = (key) => JSON.parse(localStorage.getItem(key)) ?? [];
export const write = (key, rows) => localStorage.setItem(key, JSON.stringify(rows));

// Isi localStorage dari data.json, hanya kalau belum pernah diisi
function initStorage() {
  if (localStorage.getItem('rooms') === null) write('rooms', seed.rooms);
  if (localStorage.getItem('bookings') === null) write('bookings', seed.bookings);
}
initStorage();

const countNights = (checkIn, checkOut) => Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);

// Ubah status 1 kamar (mis. 'Booked' / 'Available')
const setRoomStatus = (roomId, status) => {
  write('rooms', read('rooms').map((r) => (r.id === roomId ? { ...r, status } : r)));
};

// Tambahkan data user & kamar ke booking supaya halaman tinggal menampilkan
const withRelations = (booking) => {
  const user = HARDCODED_USERS.find((u) => u.id === booking.user_id);
  const room = read('rooms').find((r) => r.id === booking.room_id);

  return {
    ...booking,
    room_number: room?.room_number, // dipakai sebagai "Kode Booking"
    user: user && { id: user.id, name: user.name, email: user.email },
    room,
  };
};

// ---------- kamar ----------

export const getRooms = () => read('rooms');

export const getRoomById = (id) => read('rooms').find((r) => r.id === Number(id));

const checkRoomNumber = (roomNumber, ignoreId = null) => {
  if (read('rooms').some((r) => r.room_number === roomNumber && r.id !== ignoreId)) {
    throw new Error('Nomor kamar sudah dipakai.');
  }
};

export const createRoom = (roomData) => {
  checkRoomNumber(roomData.room_number);

  const room = { id: Date.now(), ...roomData };
  write('rooms', [...read('rooms'), room]);
  return room;
};

export const updateRoom = (id, roomData) => {
  checkRoomNumber(roomData.room_number, Number(id));

  write('rooms', read('rooms').map((r) => (r.id === Number(id) ? { ...r, ...roomData } : r)));
};

export const deleteRoom = (id) => {
  write('rooms', read('rooms').filter((r) => r.id !== Number(id)));
};

// ---------- booking / transaksi ----------

export const getBookings = () => read('bookings').map(withRelations);

export const getBookingsByUser = (userId) =>
  read('bookings')
    .filter((b) => b.user_id === userId)
    .map(withRelations);

export const getBookingById = (id) => {
  const booking = read('bookings').find((b) => b.id === Number(id));
  return booking && withRelations(booking);
};

export const createBooking = ({ user_id, check_in, check_out, guest_count, room_type }) => {
  const nights = countNights(check_in, check_out);
  if (!room_type) throw new Error('Tipe kamar wajib dipilih.');
  if (!(Number(guest_count) >= 1)) throw new Error('Jumlah tamu minimal 1.');
  if (!check_in || !check_out || nights < 1) throw new Error('Tanggal check-out harus setelah check-in.');

  // Ambil satu kamar yang masih tersedia untuk tipe yang dipilih
  const room = read('rooms').find((r) => r.room_type === room_type && r.status === 'Available');
  if (!room) throw new Error(`Kamar tipe ${room_type} sedang tidak tersedia.`);

  const booking = {
    id: Date.now(),
    user_id,
    room_id: room.id,
    check_in,
    check_out,
    status: 'pending', // menunggu dikonfirmasi admin
    guest_count: Number(guest_count),
    total: room.price_per_night * nights,
  };
  write('bookings', [...read('bookings'), booking]);
  setRoomStatus(room.id, 'Booked');
  return booking;
};

// status: 'pending' | 'confirm' | 'cancel'
export const updateBookingStatus = (id, status) => {
  const booking = read('bookings').find((b) => b.id === Number(id));
  if (!booking) return;

  write('bookings', read('bookings').map((b) => (b.id === booking.id ? { ...b, status } : b)));
  if (status === 'cancel') setRoomStatus(booking.room_id, 'Available'); // kamar bisa dipesan lagi
};

export const deleteBooking = (id) => {
  const booking = read('bookings').find((b) => b.id === Number(id));
  if (!booking) return;

  write('bookings', read('bookings').filter((b) => b.id !== booking.id));
  setRoomStatus(booking.room_id, 'Available');
};
