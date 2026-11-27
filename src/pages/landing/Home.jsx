import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '@/components/Modal';
import { useAuth } from '@/context/AuthContext';
import UserLayout from '@/layouts/UserLayout';
import { roomImages } from '@/constants/images';
import { ROOM_TYPES } from '@/constants/rooms';
import { errorAlert, successAlert } from '@/lib/alerts';
import { formatRupiah, toInputDate } from '@/lib/format';
import { paths } from '@/routes/paths';
import { createBooking } from '@/services';

function buildInitialData() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  return {
    check_in: toInputDate(today),
    check_out: toInputDate(tomorrow),
    guest_count: 1,
    room_type: '',
  };
}

const inputClass = 'w-full border p-3 mb-4 rounded focus:ring-2 focus:ring-blue-500';

export default function Home() {
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [data, setData] = useState(buildInitialData());

  const canBook = user && user.role !== 'admin';

  const handleConfirm = () => {
    setShowModal(false);

    try {
      createBooking({ ...data, user_id: user.id });
      setData(buildInitialData());
      successAlert('Sukses Booking Brother');
    } catch (error) {
      errorAlert('Gagal Booking', error.message);
    }
  };

  return (
    <UserLayout>
      <div className="flex-grow">
        {/* Hero */}
        <div className="relative py-20 text-center text-white">
          <img src={roomImages.suite} className="absolute inset-0 h-full w-full object-cover brightness-50" alt="" />

          {canBook ? (
            <div className="relative mx-auto w-full max-w-lg rounded-lg bg-white p-8 text-black shadow-lg">
              <h2 className="mb-6 text-center text-2xl font-bold text-gray-700">Hotel Booking Dashboard</h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowModal(true);
                }}
              >
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-2 block text-gray-600">Check-in Date</label>
                    <input
                      type="date"
                      value={data.check_in}
                      min={toInputDate()}
                      onChange={(e) => setData({ ...data, check_in: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-gray-600">Check-out Date</label>
                    <input
                      type="date"
                      value={data.check_out}
                      min={data.check_in}
                      onChange={(e) => setData({ ...data, check_out: e.target.value })}
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <label className="mb-2 block text-gray-600">Guest Count</label>
                <input
                  type="number"
                  min="1"
                  value={data.guest_count}
                  onChange={(e) => setData({ ...data, guest_count: e.target.value })}
                  className={inputClass}
                  required
                />

                <label className="mb-2 block text-gray-600">Room Type</label>
                <select
                  value={data.room_type}
                  onChange={(e) => setData({ ...data, room_type: e.target.value })}
                  className={inputClass}
                  required
                >
                  <option value="">Select Room Type</option>
                  {Object.entries(ROOM_TYPES).map(([value, room]) => (
                    <option key={value} value={value}>
                      {room.label}
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="mt-4 w-full rounded bg-black py-3 text-lg font-semibold text-white transition duration-300 hover:bg-white hover:text-black hover:outline hover:outline-1 disabled:opacity-50"
                >
                  Book Now
                </button>
              </form>
            </div>
          ) : (
            <>
              <h1 className="relative text-4xl font-bold">Selamat Datang di Skyline Hotel</h1>
              <p className="relative mt-4 text-lg">Nikmati kenyamanan dan pelayanan terbaik hanya di sini.</p>
              <Link
                to={paths.login}
                className="relative mt-6 inline-block rounded-lg bg-black px-6 py-3 font-semibold text-white shadow-lg transition duration-500 hover:bg-white hover:text-black"
              >
                Pesan Sekarang
              </Link>
            </>
          )}
        </div>

        {/* Tipe kamar */}
        <div className="container mx-auto px-6 py-16">
          <h2 className="mb-8 text-center text-3xl font-bold">Tipe Kamar</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {Object.entries(ROOM_TYPES).map(([type, room]) => (
              <div key={type} className="overflow-hidden rounded-lg bg-white shadow-md">
                <div className="w-full overflow-hidden">
                  <img
                    src={roomImages[type]}
                    alt={room.label}
                    className="h-56 w-full object-cover brightness-50 transition duration-500 hover:scale-150 hover:brightness-100"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">{room.label}</h3>
                  <p className="mt-2 text-gray-600">{room.description}</p>
                  <div className="mt-4 flex flex-row-reverse items-center justify-between font-bold">
                    <p>{formatRupiah(room.price)}/malam</p>
                    <p>Price :</p>
                  </div>
                  <div className="mt-3 h-40 font-bold">
                    <p>Fasilitas :</p>
                    <ul className="mt-2 list-inside list-disc">
                      {room.facilities.map((facility) => (
                        <li key={facility}>{facility}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Modal show={showModal} onClose={() => setShowModal(false)} maxWidth="md">
          <div className="p-6">
            <h3 className="mb-4 text-xl font-semibold">Konfirmasi Booking</h3>
            <p>Apakah Anda yakin ingin melanjutkan pemesanan?</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="rounded bg-white px-4 py-2">
                Batal
              </button>
              <button onClick={handleConfirm} className="rounded bg-black px-4 py-2 text-white transition hover:shadow-lg">
                Ya, Konfirmasi
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </UserLayout>
  );
}
