import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import api from '../api';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import { LogOut, User } from 'lucide-react';

// Define SOCKET_URL - replace with your actual socket server URL or use env variable
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export default function Chat() {
    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [socket, setSocket] = useState(null);
    const [messages, setMessages] = useState([]);
    const navigate = useNavigate();

    // Initialize user and socket connection
    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
            navigate('/');
            return;
        }
        const user = JSON.parse(userStr);
        setCurrentUser(user);

        const newSocket = io(SOCKET_URL);
        setSocket(newSocket);

        newSocket.on('connect', () => {
            newSocket.emit('register', user._id);
        });

        return () => {
            newSocket.close();
        };
    }, [navigate]);

    // Fetch users list with polling
    useEffect(() => {
        fetchUsers();
        const interval = setInterval(fetchUsers, 5000);
        return () => clearInterval(interval);
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (err) {
            console.error('Error fetching users:', err);
        }
    };

    // Fetch messages when active chat changes
    useEffect(() => {
        if (activeChat && currentUser) {
            fetchMessages(activeChat._id);
        }
    }, [activeChat, currentUser]);

    const fetchMessages = async (otherUserId) => {
        try {
            const res = await api.get(`/messages/${currentUser._id}/${otherUserId}`);
            setMessages(res.data);
        } catch (err) {
            console.error('Error fetching messages:', err);
        }
    };

    // Listen for incoming real-time messages
    useEffect(() => {
        if (socket) {
            const handleReceive = (message) => {
                setMessages((prev) => {
                    // Only add message if it belongs to current conversation or could be relevant
                    if (
                        (message.sender === currentUser?._id && message.receiver === activeChat?._id) ||
                        (message.sender === activeChat?._id && message.receiver === currentUser?._id) ||
                        (message.sender?._id === currentUser?._id && message.receiver === activeChat?._id) ||
                        (message.sender?._id === activeChat?._id && message.receiver === currentUser?._id)
                    ) {
                        return [...prev, message];
                    }
                    return prev;
                });
            };

            socket.on('receive_message', handleReceive);
            return () => socket.off('receive_message', handleReceive);
        }
    }, [socket, currentUser, activeChat]);

    const sendMessage = (text) => {
        if (!socket || !activeChat || !currentUser) return;
        socket.emit('send_message', {
            sender: currentUser._id,
            receiver: activeChat._id,
            text,
            timestamp: new Date().toISOString()
        });
    };

    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            if (socket) socket.close();
            navigate('/');
        }
    };

    if (!currentUser) return null;

    return (
        <div className="w-full h-screen bg-[#d1d7db] flex flex-col">
            {/* Header */}
            <div className="bg-[#00a884] text-white p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <img 
                        src={currentUser.avatarUrl || 'https://via.placeholder.com/40'} 
                        alt={currentUser.name} 
                        className="w-10 h-10 rounded-full object-cover" 
                    />
                    <div>
                        <h2 className="font-semibold">{currentUser.name}</h2>
                        <p className="text-sm opacity-90">@{currentUser.username}</p>
                    </div>
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={() => alert('Profile management coming soon!')}
                        className="p-2 hover:bg-[#018e6f] rounded-full transition-colors"
                        title="Profile"
                    >
                        <User size={20} />
                    </button>
                    <button
                        onClick={handleLogout}
                        className="p-2 hover:bg-[#018e6f] rounded-full transition-colors"
                        title="Logout"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-1 items-center justify-center sm:p-4">
                <div className="flex w-full h-full sm:w-[95%] sm:h-[95%] max-w-[1600px] bg-white sm:rounded-lg shadow-xl overflow-hidden border border-gray-300">
                    {/* Sidebar */}
                    <Sidebar
                        currentUser={currentUser}
                        users={users.filter(u => u._id !== currentUser._id)}
                        activeChat={activeChat}
                        setActiveChat={setActiveChat}
                    />
                    
                    {/* Chat Area */}
                    {activeChat ? (
                        <ChatWindow
                            currentUser={currentUser}
                            activeChat={activeChat}
                            messages={messages.filter(m =>
                                (m.sender === currentUser._id && m.receiver === activeChat._id) ||
                                (m.sender === activeChat._id && m.receiver === currentUser._id) ||
                                (m.sender?._id === currentUser._id && m.receiver === activeChat._id) ||
                                (m.sender?._id === activeChat._id && m.receiver === currentUser._id)
                            )}
                            sendMessage={sendMessage}
                        />
                    ) : (
                        <div className="hidden sm:flex flex-1 bg-[#f0f2f5] flex-col items-center justify-center border-l border-gray-300">
                            <div className="bg-white rounded-full p-6 mb-4 shadow-sm">
                                <div className="w-16 h-16 bg-[#00a884] rounded-full flex items-center justify-center">
                                    <span className="text-white text-2xl">💬</span>
                                </div>
                            </div>
                            <h2 className="text-2xl text-gray-700 font-light">WhatsApp Web Clone</h2>
                            <p className="text-gray-500 mt-4 text-sm max-w-md text-center">
                                Select a user to start chatting. Messages are stored on the server and updated in real-time.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}