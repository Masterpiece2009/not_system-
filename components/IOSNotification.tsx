import React from 'react';
import { NotificationData } from '../types';

interface IOSNotificationProps {
  data: NotificationData;
  onClick: () => void;
}

const IOSNotification: React.FC<IOSNotificationProps> = ({ data, onClick }) => {
  const timeAgo = (date: Date) => {
    const diff = (new Date().getTime() - date.getTime()) / 1000;
    if (diff < 60) return 'now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    return `${Math.floor(diff / 3600)}h`;
  };

  return (
    <div 
      onClick={onClick}
      className="w-full max-w-[360px] mx-auto mb-2 cursor-pointer transition-transform active:scale-95 animate-[slideIn_0.3s_ease-out]"
    >
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
      
      <div className="relative overflow-hidden rounded-[18px] backdrop-blur-xl bg-white/20 border border-white/10 shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between px-3 pt-2.5 pb-1">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-[5px] bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[1px]">
              <div className="w-full h-full bg-white rounded-[4px] flex items-center justify-center">
                 {/* Instagram Icon simplified */}
                 <svg viewBox="0 0 24 24" fill="black" className="w-3.5 h-3.5">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                 </svg>
              </div>
            </div>
            <span className="text-[13px] font-medium text-white/90 tracking-tight uppercase">Instagram</span>
          </div>
          <span className="text-[13px] text-white/60">{timeAgo(data.timestamp)}</span>
        </div>

        {/* Content */}
        <div className="px-3 pb-3 pt-0.5 flex gap-3">
          <img src={data.avatarUrl} alt="Avatar" className="w-[38px] h-[38px] rounded-full mt-1 border border-white/10" />
          <div className="flex-1 min-w-0">
             <div className="flex items-baseline justify-between">
                <h4 className="text-[15px] font-semibold text-white leading-tight truncate pr-2">{data.sender}</h4>
             </div>
             <p className="text-[15px] leading-[1.2] text-white line-clamp-3">
               {data.message}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IOSNotification;
