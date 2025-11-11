import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Navbar from '../Navigation/Navbar';
import Sidebar from '../Navigation/Sidebar';
import Toast from '../Common/Toast';
import NotificationContext from '../../context/NotificationContext';
import { useContext } from 'react';
import '../../styles/layout.css';

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { logout, user } = useAuth();
  const { notifications, removeNotification } = useContext(NotificationContext);

  return (
    <div className="main-layout">
      <Navbar 
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        onLogout={logout}
        user={user}
      />
      
      <div className="layout-container">
        <Sidebar isOpen={sidebarOpen} userRole={user?.role} />
        
        <main className="main-content">
          {children}
        </main>
      </div>

      <Toast notifications={notifications} onRemove={removeNotification} />
    </div>
  );
}
