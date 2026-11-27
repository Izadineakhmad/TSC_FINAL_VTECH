import { Link } from 'react-router-dom';
import { paths } from '@/routes/paths';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-100">
      <p className="text-6xl font-bold text-gray-700">404</p>
      <p className="text-gray-600">Halaman tidak ditemukan.</p>
      <Link to={paths.home} className="rounded bg-black px-5 py-2 text-white">
        Kembali ke beranda
      </Link>
    </div>
  );
}
