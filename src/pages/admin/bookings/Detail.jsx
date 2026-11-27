import { Link, useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import ReservationCard from '@/components/ReservationCard';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { confirmDialog, deleteWithConfirm, successAlert } from '@/lib/alerts';
import { paths } from '@/routes/paths';
import { deleteBooking, getBookingById, updateBookingStatus } from '@/services';

export default function BookingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(() => getBookingById(id));

  const changeStatus = async ({ title, newStatus, successTitle }) => {
    if (!(await confirmDialog({ title }))) return;

    updateBookingStatus(booking.id, newStatus);
    setBooking(getBookingById(booking.id)); // muat ulang supaya status baru langsung tampil
    await successAlert(successTitle);
  };

  const handleConfirm = () =>
    changeStatus({
      title: 'Apakah Anda Ingin Konfirmasi Reservasi Ini',
      newStatus: 'confirm',
      successTitle: 'Reservasi dikonfirmasi',
    });

  const handleCancel = () =>
    changeStatus({
      title: 'Apakah Anda Ingin Batalkan Reservasi Ini',
      newStatus: 'cancel',
      successTitle: 'Reservasi dibatalkan',
    });

  const handleDelete = () =>
    deleteWithConfirm({
      title: 'Apakah Anda ingin Menghapus Reservasi Ini ?',
      onDelete: () => deleteBooking(booking.id),
      successTitle: 'Berhasil Menghapus Reservasi',
      onDone: () => navigate(paths.admin.bookings),
    });

  return (
    <AuthenticatedLayout header="Booking Details">
      {booking ? (
          <>
            <ReservationCard reservation={booking} className="mb-8 w-full" />

            <div className="flex w-full items-center justify-end gap-2 pe-2">
              <Link className="rounded bg-blue-500 px-3 py-1 text-white" to={paths.admin.bookings}>
                Back to the table
              </Link>
              {booking.status === 'pending' && (
                <>
                  <button className="rounded bg-red-500 px-4 py-1 text-white hover:bg-red-400" onClick={handleDelete}>
                    Delete
                  </button>
                  <button className="rounded bg-yellow-400 px-4 py-1 text-white hover:bg-yellow-500" onClick={handleCancel}>
                    Cancel
                  </button>
                  <button className="rounded bg-green-400 px-4 py-1 text-white" onClick={handleConfirm}>
                    Confirm
                  </button>
                </>
              )}
            </div>
          </>
      ) : (
        <p className="text-gray-500">Data tidak ditemukan.</p>
      )}
    </AuthenticatedLayout>
  );
}
