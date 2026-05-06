import React, { useEffect, useRef, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FONT, COLORS } from '../../constant/Constant';
import { CheckCheck, Circle, Bell } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,  
  
} from '../../store/features/notifications/notificationsThunks';
import { type RootState, type AppDispatch } from '../../store/store';
import { type Notification } from '../../store/features/notifications/notificationsService';

const Notifications: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { notifications, unreadCount, isLoading } = useSelector(
    (state: RootState) => state.notifications
  );

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    // Initial fetch
    if (!hasFetchedRef.current) {
      dispatch(fetchNotifications());
      hasFetchedRef.current = true;
    }

    // Fetch on window focus (when user switches back to the tab)
    const handleFocus = () => {
      dispatch(fetchNotifications());
    };
    window.addEventListener('focus', handleFocus);

    // Poll every 30 seconds for real-time feel
    const interval = setInterval(() => {
      dispatch(fetchNotifications());
    }, 30000);

    return () => {
      window.removeEventListener('focus', handleFocus);
      clearInterval(interval);
    };
  }, [dispatch]);

  const handleMarkAsRead = async (id: string, read: boolean) => {
    if (read) return;
    try {
      await dispatch(markNotificationAsRead(id)).unwrap();
      toast.success('Marked as read');
    } catch {
      toast.error('Failed to mark as read');
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await dispatch(markAllNotificationsAsRead()).unwrap();
      toast.success('All notifications marked as read');
    } catch {
      toast.error('Failed to mark all as read');
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    const type = notification.type?.toLowerCase() || '';
    switch (type) {
      case 'book':
        navigate('/books');
        break;
      case 'issue':
      case 'return':
      case 'overdue':
        navigate('/reading');
        break;
      case 'activity':
        navigate('/activity');
        break;
      default:
        // Do not navigate if the type is not specifically mapped
        break;
    }
    if (!notification.read) {
      handleMarkAsRead(notification._id, notification.read);
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto mt-2" style={{ fontFamily: FONT.f1 }}>
      {/* Header */}
      <div
        className="rounded-2xl p-4 sm:p-6 mb-6 text-white"
        style={{ background: `linear-gradient(90deg, ${COLORS.header.h1} 0%, ${COLORS.header.h2} 50%, ${COLORS.header.h3} 100%)` }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-xl">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold">Your Notifications</h1>
              <p className="text-white/80 text-sm mt-1">
                You have {unreadCount} unread message{unreadCount !== 1 && 's'}.
              </p>
            </div>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {isLoading && notifications.length === 0 ? (
          <div className="text-center p-12 bg-white rounded-xl border border-gray-200">
            <div className="animate-pulse flex justify-center">
              <div className="h-8 w-8 bg-gray-300 rounded-full"></div>
            </div>
            <p className="text-gray-500 mt-4">Loading notifications...</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center p-12 bg-white rounded-xl border border-gray-200">
            <Bell className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">You don't have any notifications right now.</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification._id}
              onClick={() => handleNotificationClick(notification)}
              className={`p-4 sm:p-5 rounded-xl border transition-all cursor-pointer flex gap-4 ${
                notification.read
                  ? 'bg-white border-gray-200 hover:shadow-md'
                  : 'bg-blue-50 border-blue-200 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="pt-1">
                {notification.read ? (
                  <Circle className="w-3 h-3 text-gray-300" />
                ) : (
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`text-base ${notification.read ? 'text-gray-700 font-medium' : 'text-gray-900 font-semibold'}`}>
                    {notification.title || (notification.type === 'Overdue' ? 'Overdue Notice' : 'System Notification')}
                  </h3>
                  <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
                    {formatDate(notification.createdAt)}
                  </span>
                </div>
                <p className={`text-sm ${notification.read ? 'text-gray-500' : 'text-gray-700'}`}>
                  {notification.message}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
