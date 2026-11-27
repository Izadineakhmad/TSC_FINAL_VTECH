import { useState } from 'react';
import ReservationCard from '@/components/ReservationCard';
import { useAuth } from '@/context/AuthContext';
import UserLayout from '@/layouts/UserLayout';
import { getBookingsByUser } from '@/services';

export default function Carts() {
  const { user } = useAuth();
  const [reservations] = useState(() => getBookingsByUser(user.id));

  return (
    <UserLayout>
      <div className="flex-grow flex flex-col items-center">
        <div className="w-full flex flex-col justify-center items-center mt-8">
          {reservations.length === 0 ? (
            <p className="text-gray-500">Belum ada reservasi.</p>
          ) : (
            reservations.map((reservation) => (
              <ReservationCard key={reservation.id} reservation={reservation} className="mb-8 w-[60%] max-lg:w-[90%]" />
            ))
          )}
        </div>
      </div>
    </UserLayout>
  );
}
