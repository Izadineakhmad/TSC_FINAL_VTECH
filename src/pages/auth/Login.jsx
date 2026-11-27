import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Checkbox from '@/components/Checkbox';
import InputError from '@/components/InputError';
import InputLabel from '@/components/InputLabel';
import TextInput from '@/components/TextInput';
import { useAuth } from '@/context/AuthContext';
import { logoLogin, roomImages } from '@/constants/images';
import { paths } from '@/routes/paths';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState('');

    const submit = (e) => {
        e.preventDefault();

        try {
            const user = login(email, password);
            navigate(user.role === 'admin' ? paths.admin.dashboard : paths.home, { replace: true });
        } catch (err) {
            setError(err.message);
            setPassword('');
        }
    };

    return (
        <div className=" h-screen  flex flex-">
            <img src={roomImages.deluxe} alt="" className="object-cover w-3/4 max-xl:w-3/5 max-md:hidden" />
            <form className="flex flex-grow justify-center items-center max-md:min-w-full px-1" onSubmit={submit}>
                <div className="-translate-y-3">
                    <div className="flex justify-center">
                        <img src={logoLogin} alt="Skyline Hotel" className="w-auto h-max" />
                    </div>
                    <div>
                        <InputLabel htmlFor="email" value="Email" />
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={email}
                            className="mt-1 block w-full"
                            autoComplete="username"
                            isFocused={true}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="mt-4">
                        <InputLabel htmlFor="password" value="Password" />
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={password}
                            className="mt-1 block w-full"
                            autoComplete="current-password"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <InputError message={error} className="mt-3" />
                    <div className="flex justify-center flex-col w-full gap-3  mt-4 flex-wrap">
                        <label className="flex items-center w-full ">
                            <Checkbox
                                name="remember"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                            />
                            <span className="ms-2 text-sm text-gray-600">Remember me</span>
                        </label>
                        <Link to={paths.home} className="rounded text-gray-600 text-sm">
                            Kembali ke beranda
                        </Link>
                    </div>
                    <div className="flex items-center justify-center mt-4">
                        <button className="w-[95%] bg-black text-white rounded py-1 font-bold">
                            Login
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
