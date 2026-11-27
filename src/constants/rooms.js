/**
 * Preset tipe kamar. Sebelumnya data ini ditulis ulang di 3 tempat
 * (form create, form update, dan landing page).
 */
export const ROOM_TYPES = {
  standard: {
    label: 'Standard',
    price: 750000,
    facilities: ['WiFi', 'TV', 'Air Conditioning'],
    description: 'Pilihan terbaik untuk perjalanan bisnis atau liburan singkat dengan harga terjangkau.',
    badge: 'bg-amber-950',
  },
  suite: {
    label: 'Suite',
    price: 1350000,
    facilities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar'],
    description: 'Kamar luas dengan pemandangan indah, cocok untuk liburan keluarga.',
    badge: 'bg-gray-400',
  },
  deluxe: {
    label: 'Deluxe',
    price: 2000000,
    facilities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Mini Fridge'],
    description: 'Nikmati pengalaman menginap dengan fasilitas premium dan layanan eksklusif.',
    badge: 'bg-yellow-400',
  },
};

export const ROOM_STATUSES = ['Available', 'Booked', 'Under Maintenance'];

export const ROOM_STATUS_BADGE = {
  Available: 'bg-green-400',
  'Under Maintenance': 'bg-yellow-400',
  Booked: 'bg-blue-500',
};
