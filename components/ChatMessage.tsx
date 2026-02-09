
import React from 'react';
import { Message, MessageType } from '../types';

interface ChatMessageProps {
  message: Message;
  isMe: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, isMe }) => {
  const renderContent = () => {
    switch (message.type) {
      case MessageType.SYSTEM_EVENT:
        return (
          <div className="w-full flex justify-center my-4">
            <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-slate-200">
              {message.text}
            </span>
          </div>
        );
      case MessageType.LOCATION_STATIC:
        return (
          <div className={`p-4 rounded-2xl border ${isMe ? 'bg-indigo-700 border-indigo-500 text-white' : 'bg-white border-slate-200 text-slate-800'} shadow-sm max-w-[280px]`}>
            <div className="flex items-center gap-3 mb-2">
               <span className="text-xl">📍</span>
               <p className="text-xs font-bold uppercase opacity-70">Shared Location</p>
            </div>
            <p className="text-sm font-medium mb-3">{message.locationPayload?.addressText}</p>
            <button className={`w-full py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider ${isMe ? 'bg-white/20 hover:bg-white/30' : 'bg-slate-100 hover:bg-slate-200'}`}>
               Open in Maps
            </button>
          </div>
        );
      case MessageType.LOCATION_LIVE:
        return (
          <div className={`p-4 rounded-2xl ${isMe ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-800'} shadow-lg max-w-[280px] animate-pulse`}>
            <div className="flex items-center justify-between mb-2">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
                 <p className="text-[10px] font-bold uppercase tracking-wider">Live Tracker</p>
               </div>
            </div>
            <p className="text-sm font-bold mb-3">Cleaner is broadcasting location</p>
            <button className="w-full bg-white text-emerald-700 py-2 rounded-xl text-[10px] font-bold uppercase">
               View Live ETA
            </button>
          </div>
        );
      default:
        return (
          <div className={`px-5 py-3 rounded-2xl text-sm font-medium shadow-sm max-w-[85%] ${isMe ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none'}`}>
            {message.text}
          </div>
        );
    }
  };

  if (message.type === MessageType.SYSTEM_EVENT) return renderContent();

  return (
    <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} space-y-1 mb-4`}>
      <span className="text-[9px] font-bold text-slate-400 uppercase px-1">{message.senderName}</span>
      {renderContent()}
      <span className="text-[8px] text-slate-300 font-medium px-1">
        {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </span>
    </div>
  );
};
