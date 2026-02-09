
import React, { useEffect, useState } from 'react';
import { AppNotification, NotificationType } from '../types';
import { NotificationService } from '../services/notificationService';

export const NotificationToast: React.FC = () => {
  const [active, setActive] = useState<AppNotification | null>(null);

  useEffect(() => {
    return NotificationService.subscribe((notif) => {
      setActive(notif);
      const timer = setTimeout(() => setActive(null), 5000);
      return () => clearTimeout(timer);
    });
  }, []);

  if (!active) return null;

  const getIcon = () => {
    switch (active.type) {
      case NotificationType.EN_ROUTE: return '🚗';
      case NotificationType.ARRIVED: return '🏠';
      case NotificationType.LOCATION_CHANGE: return '📍';
      case NotificationType.LOGISTICS_ALERT: return '⚠️';
      default: return '🔔';
    }
  };

  const getTheme = () => {
    switch (active.type) {
      case NotificationType.LOGISTICS_ALERT: return 'bg-red-600';
      case NotificationType.EN_ROUTE: return 'bg-indigo-600';
      case NotificationType.ARRIVED: return 'bg-emerald-600';
      default: return 'bg-slate-900';
    }
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm px-4 animate-in slide-in-from-top-10">
      <div className={`${getTheme()} text-white p-4 rounded-3xl shadow-2xl flex items-center gap-4 border border-white/20`}>
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl shrink-0">
          {getIcon()}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-sm">{active.title}</h4>
          <p className="text-[11px] opacity-90 leading-tight">{active.body}</p>
        </div>
        <button onClick={() => setActive(null)} className="p-2 opacity-50 hover:opacity-100">
          &times;
        </button>
      </div>
    </div>
  );
};
