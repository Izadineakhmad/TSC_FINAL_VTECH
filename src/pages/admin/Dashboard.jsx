import { useEffect, useState } from 'react';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { formatRupiah } from '@/lib/format';
import { getBookings, getRooms, read, write } from '@/services';

function StatCard({ color, label, value }) {
  return (
    <div className={`${color} rounded p-6 text-white`}>
      <p className="text-xl">{label}</p>
      <p className="mt-3 text-4xl">{value}</p>
    </div>
  );
}

export default function Dashboard() {
  const [bookings] = useState(() => getBookings());
  const [rooms] = useState(() => getRooms());

  const mama = [{}, {}, {}]

  useEffect(() => {
    console.log(read("rooms"))
    console.log(read("rooms").map(rms => rms.id == 1 ? {...rms, status : "rumah"} : rms))
  }, [])


  const activeReservationCount = bookings.filter((b) => b.status === 'pending').length;
  const totalIncome = bookings.filter((b) => b.status === 'confirm').reduce((sum, b) => sum + Number(b.total), 0);
  const available = (type) => rooms.filter((r) => r.room_type === type && r.status === 'Available').length;
  const standard = available('standard');
  const suite = available('suite');
  const deluxe = available('deluxe');

  return (
    <AuthenticatedLayout header="Dashboard">

      <h1 className="text-4xl">Data Hotel</h1>

      <div className="flex w-full flex-wrap justify-center gap-4 py-12">
            <StatCard color="bg-red-400" label="Jumlah Reservasi yang Belum Dikonfirmasi" value={activeReservationCount} />
            <StatCard color="bg-green-400" label="Total Pendapatan Dari Kamar Hotel" value={formatRupiah(totalIncome)} />
            <StatCard color="bg-blue-400" label="Sisa Kamar Standard yang Tersedia" value={standard} />
            <StatCard color="bg-cyan-400" label="Sisa Kamar Suite yang Tersedia" value={suite} />
            <StatCard color="bg-lime-400" label="Sisa Kamar Deluxe yang Tersedia" value={deluxe} />
      </div>
    </AuthenticatedLayout>
  );
}
