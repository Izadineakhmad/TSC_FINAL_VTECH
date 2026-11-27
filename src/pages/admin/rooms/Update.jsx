import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '@/components/PageHeader';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { successAlert } from '@/lib/alerts';
import { parseFacilities } from '@/lib/format';
import { paths } from '@/routes/paths';
import { getRoomById, updateRoom } from '@/services';
import RoomForm from './RoomForm';

export default function RoomUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = getRoomById(id);

  return (
    <AuthenticatedLayout>
      <PageHeader title="Update Room" backTo={paths.admin.rooms} />

      {room ? (
        <RoomForm
          initialValues={{
            room_number: room.room_number,
            room_type: room.room_type,
            price_per_night: parseInt(room.price_per_night, 10),
            facilities: parseFacilities(room.facilities),
            status: room.status,
          }}
          onSubmit={async (values) => {
            updateRoom(id, values);
            await successAlert('Room updated successfully!');
            navigate(paths.admin.rooms);
          }}
        />
      ) : (
        <p className="text-gray-500">Data tidak ditemukan.</p>
      )}
    </AuthenticatedLayout>
  );
}
