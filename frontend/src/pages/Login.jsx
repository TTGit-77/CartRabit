import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { MessageCircle } from 'lucide-react';

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        name: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const endpoint = isLogin ? '/auth/login' : '/auth/register';
            const payload = isLogin 
                ? { username: formData.username, password: formData.password }
                : { username: formData.username, name: formData.name, password: formData.password };

            const res = await api.post(endpoint, payload);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            localStorage.setItem('token', res.data.token);
            navigate('/chat');
        } catch (err) {
            setError(err.response?.data?.error || 'An error occurred');
        }
    };

    return (
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
            <div className="flex flex-col items-center mb-8">
                <MessageCircle size={48} className="text-[#00a884] mb-2" />
                <h1 className="text-2xl font-bold text-gray-800">WhatsApp Web Clone</h1>
            </div>

            <div className="flex mb-6">
                <button
                    className={`flex-1 py-2 text-center font-semibold ${isLogin ? 'text-[#00a884] border-b-2 border-[#00a884]' : 'text-gray-500'}`}
                    onClick={() => setIsLogin(true)}
                >
                    Login
                </button>
                <button
                    className={`flex-1 py-2 text-center font-semibold ${!isLogin ? 'text-[#00a884] border-b-2 border-[#00a884]' : 'text-gray-500'}`}
                    onClick={() => setIsLogin(false)}
                >
                    Register
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                {!isLogin && (
                    <div className="mb-4">
                        <input
                            type="text"
                            name="name"
                            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00a884] focus:ring-1 focus:ring-[#00a884]"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required={!isLogin}
                        />
                    </div>
                )}

                <div className="mb-4">
                    <input
                        type="text"
                        name="username"
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00a884] focus:ring-1 focus:ring-[#00a884]"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-4">
                    <input
                        type="password"
                        name="password"
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#00a884] focus:ring-1 focus:ring-[#00a884]"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-[#00a884] text-white font-semibold py-2 rounded hover:bg-[#018e6f] transition-colors"
                >
                    {isLogin ? 'Login' : 'Register'}
                </button>
            </form>

            <div className="mt-4 text-sm text-gray-600">
                <p>Demo accounts:</p>
                <p>Cheran / Cheran123</p>
                <p>Pandiyan / Pandiyan123</p>
            </div>
        </div>
    );
}
