
import React, { useState, useEffect } from 'react';
import { UserRole, User } from './types';
import MemberDashboard from './views/MemberDashboard';
import CleanerDashboard from './views/CleanerDashboard';
import AdminDashboard from './views/AdminDashboard';
import MessagesView from './views/MessagesView';
import AuthView from './views/AuthView';
import ProfileView from './views/ProfileView';
import { Layout } from './components/Layout';
import { NotificationToast } from './components/NotificationToast';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentTab, setCurrentTab] = useState('Home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (currentUser) {
      setCurrentTab(currentUser.role === UserRole.ADMIN ? 'Overview' : currentUser.role === UserRole.CLEANER ? 'Schedule' : 'Home');
    }
  }, [currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
  };

  const handleOpenChat = () => {
    setCurrentTab('Messages');
  };

  if (!currentUser) {
    return <AuthView onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (currentTab === 'Messages') {
      return <MessagesView role={currentUser.role} />;
    }

    switch (currentUser.role) {
      case UserRole.MEMBER:
        if (currentTab === 'Profile') {
          return <ProfileView user={currentUser} onUpdate={handleUpdateUser} />;
        }
        return <MemberDashboard user={currentUser} onOpenChat={handleOpenChat} />;
      case UserRole.CLEANER:
        return <CleanerDashboard />;
      case UserRole.ADMIN:
        return <AdminDashboard currentTab={currentTab} />;
      default:
        return <MemberDashboard user={currentUser} onOpenChat={handleOpenChat} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <NotificationToast />
      
      <Layout 
        role={currentUser.role} 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        isSidebarOpen={isSidebarOpen} 
        setIsSidebarOpen={setIsSidebarOpen}
        user={currentUser}
        onLogout={handleLogout}
      >
        {renderContent()}
      </Layout>
    </div>
  );
};

export default App;
