import React, { useState, useEffect, useRef } from 'react';
import { AppScreen, NotificationData } from './types';
import IOSNotification from './components/IOSNotification';
import ChatApp from './components/ChatApp';
import { generateNotificationContent } from './services/geminiService';
import { WALLPAPER_URL } from './constants';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.LOCK_SCREEN);
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // To prevent double firing in React Strict Mode
  const lastCheckTime = useRef<string>('');
  const lastRandomTime = useRef<number>(Date.now());
  
  // To handle the "read book", "work", etc. state
  const hasTriggeredFor = useRef<Set<string>>(new Set());

  // 1. Clock Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. Notification Logic (The Brain)
  useEffect(() => {
    const checkSchedule = async () => {
      // Only generate notifications if we are on the lock screen (user is "inactive" on the app)
      if (screen !== AppScreen.LOCK_SCREEN) return;

      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const timeKey = `${hours}:${minutes}`;

      // A. Scheduled Tasks
      const tasks = [
        { h: 7, m: 0, id: 'morning_work', context: "It is 7:00 AM. Remind the user to text you when they get to work." },
        { h: 7, m: 15, id: 'morning_check', context: "It is 7:15 AM. Double check if they left for work yet." },
        { h: 11, m: 0, id: 'read_book', context: "It is 11:00 AM. Remind the user to read their book part." },
        { h: 15, m: 0, id: 'after_work', context: "It is 3:00 PM. Ask what the plan is after work." }
      ];

      for (const task of tasks) {
        if (task.h === hours && task.m === minutes && !hasTriggeredFor.current.has(task.id)) {
          hasTriggeredFor.current.add(task.id);
          const text = await generateNotificationContent(task.context);
          addNotification(text);
          return; // Priority to scheduled tasks
        }
      }

      // B. Random "Thinking of you" messages (simulate randomness)
      // Check every 10 seconds if we should send a random message
      const timeSinceLast = Date.now() - lastRandomTime.current;
      if (timeSinceLast > 10000) { // Check every 10 seconds
        // 5% chance every check cycle if on lock screen
        if (Math.random() < 0.05) { 
           lastRandomTime.current = Date.now();
           const text = await generateNotificationContent("It's a random time. Just send a random funny or clingy check-in message.");
           addNotification(text);
        } else {
           // Update ref so we don't get stuck
           lastRandomTime.current = Date.now();
        }
      }
    };

    const interval = setInterval(checkSchedule, 2000); // Check logic every 2 seconds
    return () => clearInterval(interval);
  }, [screen]);

  const addNotification = (text: string) => {
    const newNotif: NotificationData = {
      id: Math.random().toString(36).substr(2, 9),
      sender: 'friend ❤️', // The sender name
      message: text,
      timestamp: new Date(),
      avatarUrl: 'https://picsum.photos/200', // Random avatar
    };

    setNotifications(prev => [newNotif, ...prev]);
    
    // Attempt real browser notification
    if (Notification.permission === 'granted') {
      new Notification(`friend ❤️`, { body: text });
    } else if (Notification.permission !== 'denied') {
        Notification.requestPermission();
    }
  };

  const handleUnlock = () => {
    setScreen(AppScreen.CHAT);
    // Note: We keep notifications in the chat view to show history, 
    // but in a real app, unlocking might clear the lock screen list.
    // Here we clear the lock screen list visually by switching views.
  };

  const handleLock = () => {
    setScreen(AppScreen.LOCK_SCREEN);
    setNotifications([]); // Clear old notifications when locking to start fresh waiting
    hasTriggeredFor.current.clear(); // Optional: reset triggers for testing purposes? No, keep them for daily logic.
    // Actually for demo purposes, let's keep triggers but allow manual reset
  };

  // Helper for formatting time
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: false });
  };
  
  const formatDate = (date: Date) => {
      return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  };

  // Debug tool to force a notification
  const forceTrigger = async () => {
      const text = await generateNotificationContent("User clicked test button. Send a random 'I am testing if this works' cute message.");
      addNotification(text);
  };

  return (
    <div className="h-full w-full relative overflow-hidden bg-black">
      {screen === AppScreen.LOCK_SCREEN && (
        <div 
            className="h-full w-full flex flex-col items-center relative z-10 bg-cover bg-center transition-all duration-500"
            style={{ backgroundImage: `url(${WALLPAPER_URL})` }}
        >
            {/* Overlay Gradient for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none"></div>

            {/* Lock Icon */}
            <div className="mt-12 mb-2">
                 <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white drop-shadow-md">
                    <path d="M12 1.5a4.5 4.5 0 00-4.5 4.5v2.25H6A2.25 2.25 0 003.75 10.5v9A2.25 2.25 0 006 21.75h12a2.25 2.25 0 002.25-2.25v-9A2.25 2.25 0 0018 8.25h-1.5V6a4.5 4.5 0 00-4.5-4.5zm-3 4.5a3 3 0 116 0v2.25H9V6z" />
                 </svg>
            </div>

            {/* Date & Time */}
            <div className="flex flex-col items-center mb-8 drop-shadow-lg animate-[pulse_5s_ease-in-out_infinite]">
                <div className="text-[20px] font-medium text-white/90 tracking-wide">{formatDate(currentTime)}</div>
                <div className="text-[85px] font-bold text-white leading-none tracking-tight">{formatTime(currentTime)}</div>
            </div>

            {/* Notification Stack */}
            <div className="w-full flex-1 flex flex-col items-center justify-end px-4 pb-24 overflow-y-auto no-scrollbar mask-image-gradient">
                 <div className="flex flex-col-reverse w-full items-center gap-2">
                    {notifications.map((n) => (
                        <IOSNotification key={n.id} data={n} onClick={handleUnlock} />
                    ))}
                 </div>
                 
                 {/* Notification Center label if empty */}
                 {notifications.length === 0 && (
                     <div className="text-white/40 text-sm mb-12">No Older Notifications</div>
                 )}
            </div>

            {/* Bottom Controls (Flashlight / Camera) */}
            <div className="absolute bottom-10 w-full px-12 flex justify-between items-center z-20">
                <div className="w-[50px] h-[50px] rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 shadow-lg active:bg-white/20 transition-colors cursor-pointer" onClick={forceTrigger}>
                     {/* Using Flashlight as a "Test Trigger" button for demo */}
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>
                </div>
                <div className="w-[50px] h-[50px] rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 shadow-lg active:bg-white/20 transition-colors cursor-pointer" onClick={handleUnlock}>
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                    </svg>
                </div>
            </div>
            
            {/* Swipe bar */}
            <div className="absolute bottom-2 w-32 h-1 bg-white rounded-full left-1/2 -translate-x-1/2"></div>
            
            {/* Hint */}
            <div className="absolute top-4 right-4 text-xs text-white/30 max-w-[150px] text-right">
                Tap flashlight to test notify. Tap camera or notification to unlock.
            </div>
        </div>
      )}

      {screen === AppScreen.CHAT && (
        <ChatApp notifications={notifications} onBack={handleLock} />
      )}
    </div>
  );
};

export default App;
