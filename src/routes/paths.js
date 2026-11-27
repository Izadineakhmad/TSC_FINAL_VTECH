/** Daftar URL aplikasi, supaya tidak menulis string path berulang-ulang. */
export const paths = {
  home: '/hotel',
  login: '/login',
  carts: '/user/carts',

  admin: {
    dashboard: '/admin/dashboard',

    rooms: '/admin/rooms',
    roomCreate: '/admin/rooms/create',
    roomShow: (id) => `/admin/rooms/detail/${id}`,
    roomEdit: (id) => `/admin/rooms/update/${id}`,

    bookings: '/admin/bookings',
    bookingShow: (id) => `/admin/bookings/detail/${id}`,
  },
};

export const homePathFor = (user) => (user?.role === 'admin' ? paths.admin.dashboard : paths.home);
