import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import RoomsTable from '@/components/RoomsTable';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { ROOM_TYPES } from '@/constants/rooms';
import { deleteWithConfirm } from '@/lib/alerts';
import { paths } from '@/routes/paths';
import { deleteRoom, getRooms } from '@/services';

const filterInputClass = 'border-x-0 border-t-0 border-b-0 focus:ring-0 rounded-lg';

function RoomsList({ rooms, onChanged }) {
  const [type, setType] = useState('');
  const [query, setQuery] = useState('');

  // Filter tipe + pencarian digabung (dulu 3 useEffect yang saling menimpa)
  const visibleRooms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rooms.filter(
      (room) =>
        (!type || room.room_type === type) &&
        (!q || Object.values(room).some((value) => value?.toString().toLowerCase().includes(q))),
    );
  }, [rooms, type, query]);

  const handleDelete = (room) =>
    deleteWithConfirm({
      title: `Hapus kamar ${room.room_number}?`,
      onDelete: () => deleteRoom(room.id),
      successTitle: 'Kamar berhasil dihapus',
      onDone: onChanged,
    });

  return (
    <>
      <div className="my-2 flex w-full items-center justify-between">
        <div className="flex w-1/4 flex-col">
          <label htmlFor="type">Room Type</label>
          <select id="type" className={filterInputClass} onChange={(e) => setType(e.target.value)} value={type}>
            <option value="">All</option>
            {Object.entries(ROOM_TYPES).map(([value, room]) => (
              <option key={value} value={value}>
                {room.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={filterInputClass}
          />
        </div>
      </div>

      <div className="mb-12 mt-4 flex w-full justify-center overflow-x-auto rounded bg-white">
        <div className="m-3 w-full overflow-x-auto">
          <RoomsTable rooms={visibleRooms} onDelete={handleDelete} />
        </div>
      </div>
    </>
  );
}

export default function RoomsIndex() {
  const [rooms, setRooms] = useState(() => getRooms());

  return (
    <AuthenticatedLayout header="Tabel Rooms">

      <div className="flex w-full justify-between">
        <p className="text-3xl font-semibold">Tabel Rooms</p>
        <Link className="flex items-center rounded-lg bg-green-400 px-5 text-lg text-white" to={paths.admin.roomCreate}>
          Create
        </Link>
      </div>

      <RoomsList rooms={rooms} onChanged={() => setRooms(getRooms())} />
    </AuthenticatedLayout>
  );
}
