
import React, { useState, useRef, useEffect } from 'react';
import { Message, MessageType, UserRole, User } from '../types';
import { ChatMessage } from '../components/ChatMessage';

interface ChatThread {
  userId: string;
  userName: string;
  userRole: UserRole;
  messages: Message[];
  lastMessage: string;
  isOnline: boolean;
}

const MOCK_THREADS: ChatThread[] = [
  {
    userId: 'cust1',
    userName: 'Alice Johnson',
    userRole: UserRole.MEMBER,
    isOnline: true,
    lastMessage: 'Great! Please note the gate code is 1234.',
    messages: [
      { id: '1', senderId: 'sys', senderName: 'System', type: MessageType.SYSTEM_EVENT, text: 'Job assigned to Marcus', timestamp: new Date().toISOString() },
      { id: '2', senderId: 'cleaner1', senderName: 'Marcus', type: MessageType.TEXT, text: 'Hi Alice! I am getting ready for your clean today.', timestamp: new Date().toISOString() },
      { id: '3', senderId: 'cust1', senderName: 'Alice', type: MessageType.TEXT, text: 'Great! Please note the gate code is 1234.', timestamp: new Date().toISOString() },
    ]
  },
  {
    userId: 'cleaner1',
    userName: 'Marcus (Cleaner)',
    userRole: UserRole.CLEANER,
    isOnline: true,
    lastMessage: 'Heading to the next job now.',
    messages: [
      { id: 'c1', senderId: 'cleaner1', senderName: 'Marcus', type: MessageType.TEXT, text: 'Heading to the next job now.', timestamp: new Date().toISOString() },
      { id: 'c2', senderId: 'admin1', senderName: 'Admin', type: MessageType.TEXT, text: 'Copy that Marcus, proceed with caution.', timestamp: new Date().toISOString() },
    ]
  },
  {
    userId: 'cust2',
    userName: 'Bob Smith',
    userRole: UserRole.MEMBER,
    isOnline: false,
    lastMessage: 'Is my quote ready yet?',
    messages: [
      { id: 'b1', senderId: 'cust2', senderName: 'Bob Smith', type: MessageType.TEXT, text: 'Is my quote ready yet?', timestamp: new Date().toISOString() },
    ]
  }
];

const MessagesView: React.FC<{ role: UserRole }> = ({ role }) => {
  const isAdmin = role === UserRole.ADMIN;
  const [threads, setThreads] = useState<ChatThread[]>(MOCK_THREADS);
  const [selectedThreadId, setSelectedThreadId] = useState<string>(isAdmin ? MOCK_THREADS[0].userId : (role === UserRole.CLEANER ? 'admin1' : 'cleaner1'));
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeThread = threads.find(t => t.userId === selectedThreadId) || threads[0];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeThread.messages]);

  const sendMessage = (type: MessageType = MessageType.TEXT, payload?: any) => {
    if (!inputText && type === MessageType.TEXT) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: role.toLowerCase() + '1', // simplified
      senderName: isAdmin ? 'System Admin' : (role === UserRole.CLEANER ? 'Marcus' : 'Alice'),
      type,
      text: inputText,
      locationPayload: payload,
      timestamp: new Date().toISOString(),
    };

    const updatedThreads = threads.map(t => {
      if (t.userId === selectedThreadId) {
        return {
          ...t,
          messages: [...t.messages, newMessage],
          lastMessage: inputText || (type === MessageType.LOCATION_LIVE ? 'Live Location Shared' : '')
        };
      }
      return t;
    });

    setThreads(updatedThreads);
    setInputText('');
  };

  const renderSidebar = () => (
    <div className="w-80 border-r border-slate-100 flex flex-col bg-white">
      <div className="p-6 border-b border-slate-50">
        <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Live Support</h3>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Capture Active Conversations</p>
      </div>
      <div className="flex-1 overflow-y-auto">
        {threads.map(thread => (
          <button 
            key={thread.userId}
            onClick={() => setSelectedThreadId(thread.userId)}
            className={`w-full p-6 text-left border-b border-slate-50 transition-all flex items-start gap-4 ${selectedThreadId === thread.userId ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : 'hover:bg-slate-50'}`}
          >
            <div className="relative">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${thread.userRole === UserRole.CLEANER ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>
                {thread.userName[0]}
              </div>
              {thread.isOnline && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <p className="font-bold text-slate-900 truncate text-sm">{thread.userName}</p>
                <span className="text-[8px] font-black text-slate-300 uppercase shrink-0">{thread.userRole}</span>
              </div>
              <p className="text-[10px] text-slate-500 truncate font-medium">{thread.lastMessage}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className={`flex h-[calc(100vh-10rem)] max-w-6xl mx-auto bg-white border border-slate-200 rounded-[3rem] overflow-hidden shadow-2xl animate-in fade-in duration-500`}>
      {isAdmin && renderSidebar()}

      <div className="flex flex-col flex-1 bg-slate-50">
        {/* Header */}
        <div className="bg-white border-b border-slate-100 p-6 flex items-center justify-between shadow-sm relative z-10">
           <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${activeThread.userRole === UserRole.CLEANER ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'} rounded-2xl flex items-center justify-center font-bold text-lg`}>
                 {activeThread.userName[0]}
              </div>
              <div>
                 <h3 className="font-black text-slate-900">{activeThread.userName}</h3>
                 <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${activeThread.isOnline ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{activeThread.isOnline ? 'Online Now' : 'Offline'}</p>
                 </div>
              </div>
           </div>
           <div className="flex items-center gap-3">
              <button className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors">
                 <span className="text-xl">📞</span>
              </button>
              {isAdmin && (
                 <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-100">
                    Control Panel
                 </button>
              )}
           </div>
        </div>

        {/* Message List */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-2 scroll-smooth">
           {activeThread.messages.map((msg) => (
             <ChatMessage key={msg.id} message={msg} isMe={msg.senderId === role.toLowerCase() + '1' || (isAdmin && msg.senderId === 'admin1')} />
           ))}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white border-t border-slate-100">
           <div className="flex items-center gap-3 max-w-4xl mx-auto">
              {role === UserRole.CLEANER && (
                <button 
                  onClick={() => sendMessage(MessageType.LOCATION_LIVE)}
                  className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-100 transition-colors shadow-inner"
                  title="Share Live Location"
                >
                  📡
                </button>
              )}
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder={`Private message to ${activeThread.userName.split(' ')[0]}...`}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-[1.5rem] px-6 py-4 outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all font-medium text-sm"
              />
              <button 
                onClick={() => sendMessage()}
                className="p-4 bg-indigo-600 text-white rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition-all"
              >
                <svg className="w-6 h-6 rotate-90" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesView;
