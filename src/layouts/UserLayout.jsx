import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { logoWide } from '@/constants/images';
import { paths } from '@/routes/paths';

export default function UserLayout({ children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate(paths.login, { replace: true });
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <nav className="bg-white text-black p-4 flex justify-between items-center shadow overflow-x-scroll">
                <img src={logoWide} alt="Skyline Hotel" className="w-44" />
                <ul className="flex gap-6 max-sm:text-[0.75rem] md:text-lg ">
                    <li>
                        <Link to={paths.home} className="hover:underline">
                            Home
                        </Link>
                    </li>
                    {user ? (
                        <>
                            {user.role !== 'admin' && (
                                <li>
                                    <Link to={paths.carts} className="hover:underline">
                                        Carts
                                    </Link>
                                </li>
                            )}
                            <li>
                                <button className="hover:underline" onClick={handleLogout}>
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <li>
                            <Link to={paths.login} className="hover:underline">
                                Login
                            </Link>
                        </li>
                    )}
                </ul>
            </nav>

            {children}

            <footer className="bg-white text-black text-center p-4 shadow-md w-full">
                <p>&copy; {new Date().getFullYear()} Skyline Hotel. All rights reserved.</p>
            </footer>
        </div>
    );
}
