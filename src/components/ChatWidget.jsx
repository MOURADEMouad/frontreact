import { useState, useEffect, useRef } from 'react';
// import io from 'socket.io-client';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Mock socket for static version
const socket = {
    emit: (event, data) => console.log(`[Mock Socket] Emit: ${event}`, data),
    on: (event, callback) => console.log(`[Mock Socket] Listening: ${event}`),
    off: (event) => console.log(`[Mock Socket] Off: ${event}`),
    connect: () => { },
    disconnect: () => { }
};

const ChatWidget = () => {
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [messageList, setMessageList] = useState([]);
    const [room, setRoom] = useState('');

    useEffect(() => {
        // Generate a room ID (User ID or Random for Guest)
        const roomId = user ? `user_${user._id}` : `guest_${Math.floor(Math.random() * 1000)}`;
        setRoom(roomId);
        socket.emit('join_room', roomId);

        // Listen for messages
        socket.on('receive_message', (data) => {
            setMessageList((list) => [...list, data]);
        });

        // Initial Greeting
        setMessageList([
            {
                author: 'AI Bot',
                message: 'Hello! 👋 How can I help you today?',
                time: new Date().toLocaleTimeString(),
            }
        ]);

        return () => {
            socket.off('receive_message');
        };
    }, [user]);

    const sendMessage = async () => {
        if (message !== '') {
            const messageData = {
                room: room,
                author: user ? user.name : 'Guest',
                message: message,
                time: new Date().toLocaleTimeString(),
            };

            await socket.emit('send_message', messageData);
            setMessageList((list) => [...list, messageData]);
            setMessage('');
        }
    };

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {!isOpen && (
                <button
                    onClick={toggleChat}
                    className="bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-110 animate-bounce"
                >
                    <MessageCircle className="w-8 h-8" />
                </button>
            )}

            {isOpen && (
                <div className="bg-white rounded-lg shadow-2xl w-80 sm:w-96 flex flex-col h-[500px] border border-gray-200 animate-fadeInUp">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-t-lg flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <Bot className="w-6 h-6" />
                            <span className="font-bold">ShopMERN Support</span>
                        </div>
                        <button onClick={toggleChat} className="hover:text-gray-200">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
                        {messageList.map((msg, index) => {
                            const isMe = msg.author === (user ? user.name : 'Guest');
                            const isBot = msg.author === 'AI Bot';
                            return (
                                <div
                                    key={index}
                                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-lg text-sm ${isMe
                                            ? 'bg-indigo-600 text-white rounded-br-none'
                                            : isBot
                                                ? 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                                                : 'bg-gray-200 text-gray-800 rounded-bl-none'
                                            }`}
                                    >
                                        {!isMe && <p className="text-xs font-bold mb-1 text-indigo-500">{msg.author}</p>}
                                        <p>{msg.message}</p>
                                    </div>
                                    <span className="text-xs text-gray-400 mt-1">{msg.time}</span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t bg-white rounded-b-lg">
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={message}
                                onChange={(event) => setMessage(event.target.value)}
                                onKeyPress={(event) => {
                                    event.key === 'Enter' && sendMessage();
                                }}
                                placeholder="Type a message..."
                                className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:border-indigo-500 text-sm"
                            />
                            <button
                                onClick={sendMessage}
                                className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition-colors"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChatWidget;
