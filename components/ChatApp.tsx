import React, { useState, useEffect, useRef } from 'react';
import { NotificationData } from '../types';

interface ChatAppProps {
  notifications: NotificationData[];
  onBack: () => void;
}

const ChatApp: React.FC<ChatAppProps> = ({ notifications, onBack }) => {
  const [messages, setMessages] = useState<{text: string, isMe: boolean}[]>([]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Convert notifications to chat messages
    const initialMessages = notifications.map(n => ({ text: n.message, isMe: false }));
    setMessages(initialMessages);
  }, [notifications]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if(!input.trim()) return;
    setMessages(prev => [...prev, { text: input, isMe: true }]);
    setInput('');
  };

  return (
    <div className="h-full w-full bg-black flex flex-col animate-[fadeIn_0.3s_ease-out]">
        <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>

      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-800 flex items-center justify-between pt-12 bg-black">
        <button onClick={onBack} className="text-white flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            <span className="font-semibold text-lg">Back</span>
        </button>
        <span className="font-bold text-lg">friend ❤️</span>
        <div className="w-8"></div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        {messages.length === 0 && (
            <div className="h-full flex items-center justify-center text-gray-500 text-sm">
                No messages yet. Lock screen to wait.
            </div>
        )}
        {messages.map((m, i) => (
            <div key={i} className={`flex ${m.isMe ? 'justify-end' : 'justify-start'}`}>
                {!m.isMe && <div className="w-8 h-8 rounded-full bg-gray-700 mr-2 overflow-hidden flex-shrink-0">
                    <img src="https://picsum.photos/100/100" className="w-full h-full object-cover" />
                </div>}
                <div className={`max-w-[70%] px-4 py-2 rounded-2xl text-[15px] ${
                    m.isMe ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-white'
                }`}>
                    {m.text}
                </div>
            </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-black border-t border-gray-800 pb-8">
        <div className="flex items-center bg-zinc-900 rounded-full px-4 py-2 border border-zinc-800">
            <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Message..."
                className="flex-1 bg-transparent text-white outline-none placeholder-gray-500"
            />
            {input && (
                <button onClick={send} className="text-blue-500 font-semibold ml-2">Send</button>
            )}
        </div>
      </div>
    </div>
  );
};

export default ChatApp;
