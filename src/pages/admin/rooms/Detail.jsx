import { Link, useParams } from 'react-router-dom';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { ROOM_TYPES } from '@/constants/rooms';
import { formatRupiah, parseFacilities } from '@/lib/format';
import { paths } from '@/routes/paths';
import { getRoomById } from '@/services';

const cell = 'border border-gray-200 px-4 py-2';

export default function RoomDetail() {
  const { id } = useParams();
  const room = getRoomById(id);

  return (
    <AuthenticatedLayout header="Room Details">
      {room ? (
          <div className="container mx-auto px-4">
            <div className="mb-6 flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gray-800">
                Detail Kamar <span className="capitalize">{room.room_type}</span>
              </h1>
            </div>

            <div className="overflow-hidden rounded-lg bg-white shadow-lg">
              <div className="p-6">
                <h2 className="mb-4 text-center text-2xl font-semibold">Room {room.room_number}</h2>
                <table className="w-full table-auto border-collapse border border-gray-200">
                  <tbody>
                    <tr>
                      <td className={cell}>Room Type</td>
                      <td className={`${cell} capitalize`}>
                        <p className={`w-max rounded px-3 py-[2px] font-semibold text-white ${ROOM_TYPES[room.room_type]?.badge ?? 'bg-gray-400'}`}>
                          {room.room_type}
                        </p>
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className={cell}>Harga Per Malam</td>
                      <td className={cell}>{formatRupiah(room.price_per_night)}</td>
                    </tr>
                    <tr>
                      <td className={cell}>Status</td>
                      <td className={cell}>{room.status}</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className={cell}>Fasilitas</td>
                      <td className={cell}>
                        <ul className="list-inside list-disc">
                          {parseFacilities(room.facilities).map((facility) => (
                            <li key={facility}>{facility}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Link className="mr-3 rounded bg-yellow-400 px-4 py-2 font-bold text-white hover:bg-yellow-500" to={paths.admin.rooms}>
                Back
              </Link>
              <Link className="mr-3 rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-600" to={paths.admin.roomEdit(room.id)}>
                Edit Room
              </Link>
            </div>
          </div>
      ) : (
        <p className="text-gray-500">Data tidak ditemukan.</p>
      )}
    </AuthenticatedLayout>
  );
}
