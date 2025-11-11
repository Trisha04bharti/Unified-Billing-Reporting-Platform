import { useContext } from 'react';
import NotificationContext from '../context/NotificationContext.jsx';

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider');
  }

  return {
    notify: (message, type = 'info') => context.addNotification(message, type),
    success: (message) => context.addNotification(message, 'success'),
    error: (message) => context.addNotification(message, 'error'),
    warning: (message) => context.addNotification(message, 'warning'),
    info: (message) => context.addNotification(message, 'info')
  };
};
