import { useState, useEffect, useRef } from 'react';
import { Send, UserCircle, ArrowLeft } from 'lucide-react';

export default function ChatWindow({ currentUser, activeChat, messages, sendMessage, onBack = () => { } }) {
    const [text, setText] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        sendMessage(text);
        setText('');
    };

    const formatTime = (isoString) => {
        const d = new Date(isoString);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="flex-1 flex flex-col h-full bg-[#efeae2]">
            {/* Header */}
            <div className="h-16 bg-[#f0f2f5] flex items-center px-4 border-b border-gray-300 shrink-0">
                <button className="mr-3 sm:hidden" onClick={onBack}>
                    <ArrowLeft className="text-gray-500" />
                </button>
                <div className="flex items-center gap-3">
                    {activeChat.avatarUrl ? (
                        <img src={activeChat.avatarUrl} alt="avatar" className="w-10 h-10 rounded-full" />
                    ) : (
                        <UserCircle className="w-10 h-10 text-gray-400" />
                    )}
                    <span className="font-medium text-gray-800">{activeChat.username}</span>
                </div>
            </div>

            {/* Messages Window */}
            <div
                className="flex-1 overflow-y-auto p-4 sm:p-6"
                style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundRepeat: 'repeat', backgroundSize: 'contain' }}
            >
                {messages.map((msg, idx) => {
                    const isOwn = msg.sender === currentUser._id || msg.sender?._id === currentUser._id;
                    return (
                        <div key={msg._id || idx} className={`flex mb-3 ${isOwn ? 'justify-end' : 'justify-start'}`}>
                            <div
                                className={`max-w-[85%] sm:max-w-[65%] rounded-lg px-3 py-1.5 shadow-sm relative ${isOwn ? 'bg-[#d9fdd3]' : 'bg-white'}`}
                            >
                                <div className="text-[14.2px] leading-[19px] whitespace-pre-wrap word-break pl-1 pr-12 pb-2 mr-2 text-[#111b21]">
                                    {msg.text}
                                </div>
                                <div className="absolute right-2 bottom-1 text-[11px] text-[#667781] whitespace-nowrap">
                                    {formatTime(msg.timestamp || new Date().toISOString())}
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="bg-[#f0f2f5] p-3 sm:px-4 flex items-center shrink-0">
                <form onSubmit={handleSend} className="flex-1 flex items-center gap-3">
                    <input
                        type="text"
                        className="flex-1 h-11 rounded-lg px-4 focus:outline-none text-[15px] border-none shadow-sm"
                        placeholder="Type a message"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="p-[10px] rounded-full hover:bg-gray-200 transition-colors"
                        disabled={!text.trim()}
                    >
                        <Send size={22} className={text.trim() ? "text-[#00a884]" : "text-gray-400"} />
                    </button>
                </form>
            </div>
        </div>
    );
}
