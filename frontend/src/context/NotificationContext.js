import { createContext, useContext, useState } from 'react';
import { Droplets, Headphones, Quote, Sparkles, HeartPulse, Trophy } from 'lucide-react';

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "💧 Hydration Target",
      message: "Time for a fresh glass of water to refresh cognitive focus!",
      time: "10 mins ago",
      read: false,
      icon: Droplets,
      color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20"
    },
    {
      id: 2,
      title: "🧘 Afternoon Meditation",
      message: "Your 10-min stress relief meditation session is ready.",
      time: "1 hour ago",
      read: false,
      icon: Headphones,
      color: "text-teal-500 bg-teal-500/10 border-teal-500/20"
    },
    {
      id: 3,
      title: "✨ Daily Mindful Affirmation",
      message: "“Peace comes from within. Do not seek it without.”",
      time: "3 hours ago",
      read: true,
      icon: Quote,
      color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20"
    },
    {
      id: 4,
      title: "🏆 Streak Milestone Unlocked",
      message: "You reached a 5-day consistent check-in streak (+100 XP)!",
      time: "Yesterday",
      read: true,
      icon: Trophy,
      color: "text-amber-500 bg-amber-500/10 border-amber-500/20"
    }
  ]);

  const toggleDrawer = () => setIsOpen(!isOpen);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{
      isOpen,
      setIsOpen,
      toggleDrawer,
      notifications,
      unreadCount,
      markAllAsRead
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
