import { Link } from 'react-router-dom';
import Table from '@/components/Table';
import { paths } from '@/routes/paths';
import { ROOM_STATUS_BADGE, ROOM_TYPES } from '@/constants/rooms';
import { formatRupiah, parseFacilities } from '@/lib/format';

export default function RoomsTable({ rooms, onDelete }) {
  const columns = [
    { key: 'room_number', header: 'Room Number' },
    {
      key: 'room_type',
      header: 'Room Type',
      className: 'capitalize',
      render: (room) => (
        <p className={`text-white rounded font-semibold py-[2px] ${ROOM_TYPES[room.room_type]?.badge ?? 'bg-gray-400'}`}>
          {room.room_type}
        </p>
      ),
    },
    { key: 'price_per_night', header: 'Harga Per Malam', render: (room) => formatRupiah(room.price_per_night) },
    {
      key: 'facilities',
      header: 'Fasilitas',
      render: (room) => (
        <ul className="mx-auto w-[60%] list-disc text-left">
          {parseFacilities(room.facilities).map((facility) => (
            <li key={facility}>{facility}</li>
          ))}
        </ul>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (room) => (
        <p className={`mx-auto w-32 rounded py-[2px] font-semibold capitalize text-white ${ROOM_STATUS_BADGE[room.status] ?? 'bg-blue-500'}`}>
          {room.status}
        </p>
      ),
    },
  ];

  return (
    <Table
      className="max-lg:w-max"
      columns={columns}
      rows={rooms}
      emptyMessage="Tidak ada kamar yang cocok."
      actions={(room) => (
        <div className="flex flex-col items-center justify-center gap-1">
          <Link className="w-32 rounded bg-yellow-400 py-1" to={paths.admin.roomEdit(room.id)}>
            Edit
          </Link>
          <Link className="w-32 rounded bg-teal-400 py-1 text-white" to={paths.admin.roomShow(room.id)}>
            Detail
          </Link>
          <button className="w-32 rounded bg-red-500 py-1 text-white" onClick={() => onDelete(room)}>
            Delete
          </button>
        </div>
      )}
    />
  );
}
