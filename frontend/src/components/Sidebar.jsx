import { UserCircle } from 'lucide-react';

export default function Sidebar({ currentUser, users, activeChat, setActiveChat }) {
    return (
        <div className={`w-full sm:w-[350px] md:w-[400px] flex flex-col bg-white border-r border-gray-300 h-full ${activeChat ? 'hidden sm:flex' : 'flex'}`}>
            {/* Header */}
            <div className="h-16 bg-[#f0f2f5] flex items-center px-4 justify-between border-b border-gray-300 shrink-0">
                <div className="flex items-center gap-3">
                    {currentUser.avatarUrl ? (
                        <img src={currentUser.avatarUrl} alt="avatar" className="w-10 h-10 rounded-full" />
                    ) : (
                        <UserCircle className="w-10 h-10 text-gray-400" />
                    )}
                    <span className="font-medium text-gray-800">{currentUser.username}</span>
                </div>
            </div>

            {/* User List */}
            <div className="flex-1 overflow-y-auto bg-white">
                {users.map((user) => (
                    <div
                        key={user._id}
                        onClick={() => setActiveChat(user)}
                        className={`flex items-center px-4 py-3 cursor-pointer border-b border-[#f2f2f2] transition-colors ${activeChat?._id === user._id ? 'bg-[#f0f2f5]' : 'hover:bg-[#f5f6f6]'}`}
                    >
                        {user.avatarUrl ? (
                            <img src={user.avatarUrl} alt="avatar" className="w-12 h-12 rounded-full mr-4" />
                        ) : (
                            <UserCircle className="w-12 h-12 text-gray-400 mr-4" />
                        )}
                        <div className="flex-1 min-w-0">
                            <h3 className="text-[17px] text-[#111b21] truncate">{user.username}</h3>
                            <p className="text-[13px] text-[#667781] truncate">Click to start chatting</p>
                        </div>
                    </div>
                ))}
                {users.length === 0 && (
                    <div className="p-6 text-center text-gray-400 text-sm">
                        No other users available. Open a new window and login as someone else!
                    </div>
                )}
            </div>
        </div>
    );
}
