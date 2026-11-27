import { Navigate, Route, Routes } from 'react-router-dom';
import { RequireAuth } from '@/routes/guards';
import { paths } from '@/routes/paths';

import Home from '@/pages/landing/Home';
import Carts from '@/pages/landing/Carts';
import Login from '@/pages/auth/Login';
import Dashboard from '@/pages/admin/Dashboard';
import RoomsIndex from '@/pages/admin/rooms/Index';
import RoomCreate from '@/pages/admin/rooms/Create';
import RoomUpdate from '@/pages/admin/rooms/Update';
import RoomDetail from '@/pages/admin/rooms/Detail';
import BookingsIndex from '@/pages/admin/bookings/Index';
import BookingDetail from '@/pages/admin/bookings/Detail';
import NotFound from '@/pages/NotFound';

const { admin } = paths;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={paths.home} replace />} />
      <Route path={paths.home} element={<Home />} />
      <Route path={paths.login} element={<Login />} />

      {/* Role user */}
      <Route element={<RequireAuth role="user" />}>
        <Route path={paths.carts} element={<Carts />} />
      </Route>

      {/* Role admin */}
      <Route element={<RequireAuth role="admin" />}>
        <Route path={admin.dashboard} element={<Dashboard />} />

        <Route path={admin.rooms} element={<RoomsIndex />} />
        <Route path={admin.roomCreate} element={<RoomCreate />} />
        <Route path={admin.roomShow(':id')} element={<RoomDetail />} />
        <Route path={admin.roomEdit(':id')} element={<RoomUpdate />} />

        <Route path={admin.bookings} element={<BookingsIndex />} />
        <Route path={admin.bookingShow(':id')} element={<BookingDetail />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
