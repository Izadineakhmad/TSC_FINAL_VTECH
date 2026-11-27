import { roomImages } from '@/constants/images';
import { formatDate, formatRupiah } from '@/lib/format';

/** Kartu reservasi — dipakai di halaman Carts (user) dan Detail Booking (admin). */
export default function ReservationCard({ reservation, className = '' }) {
  const image = roomImages[reservation.room?.room_type];
  const isConfirmed = reservation.status === 'confirm';

  return (
    <div className={`flex overflow-hidden rounded-xl bg-white shadow-lg  ${className}`}>
      <div className="group relative min-h-64 w-96 overflow-hidden bg-red-500">
        <img
          src={image}
          alt="Room"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="m-5 flex w-full flex-col justify-between">
        <div className="flex max-sm:flex-col justify-between text-2xl capitalize text-gray-700 max-sm:mb-4">
          <p className="font-bold">Kode Reservasi :</p>
          {reservation.room_number}
        </div>

        <div className="-translate-y-2 space-y-2 text-gray-700">
          <p>
            <span className="font-semibold">Check-in:</span> {formatDate(reservation.check_in)}
          </p>
          <p>
            <span className="font-semibold">Check-out:</span> {formatDate(reservation.check_out)}
          </p>
          <p>
            <span className="font-semibold">Tamu:</span> {reservation.guest_count} Orang
          </p>
          <div className="grid sm:grid-cols-2 ">
            <div className="text-xl font-semibold">
              Status:
              <p className={`w-max rounded-lg text-2xl font-bold capitalize ${isConfirmed ? 'text-green-500' : 'text-red-500'}`}>
                {reservation.status}
              </p>
            </div>
            <div className="sm:text-end text-xl font-semibold text-gray-900">
              Total Harga
              <p className="text-2xl">{formatRupiah(reservation.total)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
