import { useState } from 'react';
import { Send } from 'lucide-react';
import BottomNav from './BottomNav';

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [messages, setMessages] = useState<{ [key: string]: any[] }>({
    '1': [
      { id: 1, sender: 'driver', text: 'Hi! I will pick you up at Main Campus.', time: '08:15 AM' },
      { id: 2, sender: 'user', text: 'Great! I will be there.', time: '08:16 AM' },
      { id: 3, sender: 'driver', text: 'I am 5 minutes away.', time: '08:20 AM' }
    ],
    '2': [
      { id: 1, sender: 'driver', text: 'Good morning! Ready for the ride?', time: '08:45 AM' },
      { id: 2, sender: 'user', text: 'Yes, see you soon!', time: '08:46 AM' }
    ]
  });
  const [inputText, setInputText] = useState('');

  const chats = [
    { id: '1', name: 'Sarah Chen', lastMessage: 'I am 5 minutes away.', time: '08:20 AM', unread: 2 },
    { id: '2', name: 'Ahmad Haris', lastMessage: 'Yes, see you soon!', time: '08:46 AM', unread: 0 }
  ];

  const handleSendMessage = () => {
    if (inputText.trim() && selectedChat) {
      const newMessage = {
        id: messages[selectedChat].length + 1,
        sender: 'user',
        text: inputText,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => ({
        ...prev,
        [selectedChat]: [...prev[selectedChat], newMessage]
      }));
      setInputText('');
    }
  };

  if (selectedChat) {
    const chat = chats.find(c => c.id === selectedChat);
    const chatMessages = messages[selectedChat] || [];

    return (
      <div className="h-full bg-gray-50 flex flex-col">
        <div className="bg-white px-4 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedChat(null)}
              className="text-blue-600 font-medium"
            >
              Back
            </button>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-gray-900">{chat?.name}</h1>
              <p className="text-xs text-gray-500">Active now</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 pb-24">
          <div className="space-y-3">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-900 shadow'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-20 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              className="p-3 bg-blue-600 text-white rounded-full active:scale-95 transition-transform disabled:bg-gray-400"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      <div className="bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-24">
        {chats.length > 0 ? (
          <div className="space-y-2">
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className="bg-white rounded-2xl shadow p-4 active:scale-95 transition-transform cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-semibold">
                      {chat.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-gray-900">{chat.name}</h3>
                      <span className="text-xs text-gray-500">{chat.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                  </div>
                  {chat.unread > 0 && (
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">{chat.unread}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center px-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Send className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">No Messages</h3>
            <p className="text-sm text-gray-600">
              Start a conversation with your drivers
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
