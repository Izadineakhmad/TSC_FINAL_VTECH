import { Link } from 'react-router-dom';
import { useState } from 'react';
import Table from '@/components/Table';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { deleteWithConfirm } from '@/lib/alerts';
import { formatDate, formatRupiah } from '@/lib/format';
import { paths } from '@/routes/paths';
import { deleteBooking, getBookings } from '@/services';

const columns = [
  { key: 'room_number', header: 'Kode Booking', className: 'whitespace-nowrap capitalize' },
  { key: 'user', header: 'Username', render: (b) => b.user?.name ?? '-' },
  { key: 'room', header: 'Room No', render: (b) => b.room?.room_number ?? '-' },
  { key: 'check_in', header: 'Check-in', render: (b) => formatDate(b.check_in) },
  { key: 'check_out', header: 'Check-out', render: (b) => formatDate(b.check_out) },
  {
    key: 'status',
    header: 'Status',
    render: (b) => (
      <p className={`rounded p-1 font-bold capitalize text-white ${b.status === 'confirm' ? 'bg-green-500' : 'bg-red-500'}`}>
        {b.status}
      </p>
    ),
  },
  { key: 'guest_count', header: 'Guest Count' },
  { key: 'total', header: 'Total', className: 'whitespace-nowrap', render: (b) => formatRupiah(b.total) },
];

export default function BookingsIndex() {
  const [bookings, setBookings] = useState(() => getBookings());

  const handleDelete = (booking) =>
    deleteWithConfirm({
      title: 'Apakah Anda ingin Menghapus Reservasi Ini ?',
      onDelete: () => deleteBooking(booking.id),
      successTitle: 'Berhasil Menghapus Reservasi',
      onDone: () => setBookings(getBookings()),
    });

  return (
    <AuthenticatedLayout header="Bookings">

      <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden bg-white p-6 shadow-sm sm:rounded-lg">
          <h2 className="mb-4 text-xl font-semibold">Bookings List</h2>
          <div className="overflow-x-auto">
                <Table
                  columns={columns}
                  rows={bookings}
                  actions={(booking) => (
                    <div className="flex items-center justify-center gap-2">
                      <Link className="rounded bg-teal-400 px-4 py-1 text-white" to={paths.admin.bookingShow(booking.id)}>
                        Detail
                      </Link>
                      <button className="rounded bg-red-500 px-4 py-1 text-white" onClick={() => handleDelete(booking)}>
                        Delete
                      </button>
                    </div>
                  )}
                />
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
