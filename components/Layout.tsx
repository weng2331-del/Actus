
import React, { useState } from 'react';
import { UserRole, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  role: UserRole;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  user: User;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, role, currentTab, setCurrentTab, isSidebarOpen, setIsSidebarOpen, user, onLogout }) => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const getBrandColor = () => {
    switch (role) {
      case UserRole.CLEANER: return 'bg-emerald-600';
      case UserRole.ADMIN: return 'bg-slate-800';
      default: return 'bg-indigo-600';
    }
  };

  const navItems = {
    [UserRole.MEMBER]: ['Home', 'My Bookings', 'Messages', 'Profile'],
    [UserRole.CLEANER]: ['Schedule', 'Messages', 'Earnings', 'Support'],
    [UserRole.ADMIN]: ['Overview', 'Bookings', 'Messages', 'Team', 'Wages', 'Sales Report', 'Settings'],
  };

  const handleNavClick = (item: string) => {
    setCurrentTab(item);
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex w-full min-h-screen">
      {/* Sidebar - Desktop */}
      <aside 
        className={`hidden md:flex flex-col transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20 px-3' : 'w-64 px-6'} ${getBrandColor()} text-white sticky top-0 h-screen py-6 z-50 shadow-2xl`}
      >
        {/* Collapse Toggle Button */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-white text-slate-900 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-[60] border border-slate-100"
        >
          <span className={`text-[10px] font-black transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`}>
            ◀
          </span>
        </button>

        <div className={`mb-10 flex flex-col items-center ${isCollapsed ? '' : 'items-start'}`}>
          <h1 
            className={`font-bold tracking-tight cursor-pointer transition-all duration-300 ${isCollapsed ? 'text-xl' : 'text-2xl'}`} 
            onClick={() => setCurrentTab(role === UserRole.ADMIN ? 'Overview' : 'Home')}
          >
            {isCollapsed ? 'AC' : <>ACTUS<span className="font-light">CLEANER</span></>}
          </h1>
          {!isCollapsed && <p className="text-[10px] opacity-70 mt-1 uppercase tracking-widest">{role} PORTAL</p>}
        </div>

        <nav className="flex-1 space-y-2 overflow-x-hidden">
          {navItems[role].map((item) => (
            <button 
              key={item} 
              onClick={() => handleNavClick(item)}
              title={isCollapsed ? item : ''}
              className={`w-full text-left transition-all font-medium flex items-center gap-3 overflow-hidden ${isCollapsed ? 'justify-center p-3 rounded-xl' : 'px-4 py-3 rounded-lg'} ${currentTab === item ? 'bg-white/20 shadow-inner' : 'hover:bg-white/10'}`}
            >
              <span className="shrink-0 text-sm font-black">
                {item.charAt(0)}
              </span>
              {!isCollapsed && <span className="truncate whitespace-nowrap text-sm">{item}</span>}
            </button>
          ))}
        </nav>

        <div className={`mt-auto pt-6 border-t border-white/10 ${isCollapsed ? 'flex justify-center' : ''}`}>
          <div className="flex items-center gap-3 max-w-full">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold shrink-0 shadow-lg">
              {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <p className="text-sm font-black truncate leading-tight">{user.name}</p>
                <p className="text-[9px] opacity-60 font-black uppercase tracking-[0.15em] leading-tight mb-1">{user.role}</p>
                <p className="text-[10px] opacity-70 cursor-pointer hover:underline font-bold" onClick={onLogout}>Logout</p>
              </div>
            )}
          </div>
          {isCollapsed && (
             <button 
              onClick={onLogout}
              className="mt-4 text-[10px] font-black uppercase opacity-50 hover:opacity-100 transition-opacity"
              title="Logout"
             >
               OUT
             </button>
          )}
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-slate-200 px-4 h-16 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">ACTUS<span className="text-indigo-600 font-light">CLEANER</span></h1>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {isSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setIsSidebarOpen(false)}>
          <div className={`w-64 h-full ${getBrandColor()} p-6 shadow-2xl transition-transform transform`} onClick={e => e.stopPropagation()}>
             <h1 className="text-2xl font-bold text-white mb-2">ACTUS</h1>
             <p className="text-[10px] text-white/50 font-black uppercase tracking-widest mb-8">{user.role} SESSION</p>
             <nav className="space-y-4">
              {navItems[role].map((item) => (
                <button 
                  key={item} 
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left text-white text-lg font-medium ${currentTab === item ? 'opacity-100 underline underline-offset-8' : 'opacity-70'}`}
                >
                  {item}
                </button>
              ))}
              <div className="pt-8 mt-8 border-t border-white/10">
                <p className="text-white font-bold">{user.name}</p>
                <button 
                  onClick={onLogout}
                  className="text-white/50 text-xs font-bold uppercase tracking-widest mt-2 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 mt-16 md:mt-0 p-4 md:p-8 lg:p-12 overflow-y-auto max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
};
