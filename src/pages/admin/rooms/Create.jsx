import { useNavigate } from 'react-router-dom';
import PageHeader from '@/components/PageHeader';
import AuthenticatedLayout from '@/layouts/AuthenticatedLayout';
import { successAlert } from '@/lib/alerts';
import { paths } from '@/routes/paths';
import { createRoom } from '@/services';
import RoomForm from './RoomForm';

export default function RoomCreate() {
  const navigate = useNavigate();

  return (
    <AuthenticatedLayout>
      <PageHeader title="Create Room" backTo={paths.admin.rooms} />

      <RoomForm
        onSubmit={async (values) => {
          createRoom(values);
          await successAlert('Room created successfully!');
          navigate(paths.admin.rooms);
        }}
      />
    </AuthenticatedLayout>
  );
}
