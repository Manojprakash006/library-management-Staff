import Header from './Header/Header';
import Navbar from './Navbar/Navbar';
import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { socketService } from '../api/socketService';
import { addNotification, setUnreadCount } from '../store/slices/notificationsSlice';
import toast from 'react-hot-toast';
import { fetchBooks, fetchCategories } from '../store/features/books/booksThunks';
import { fetchRacks } from '../store/features/racks/racksThunks';
import { fetchStatCards } from '../store/features/dashboard/dashboardThunks';
import type { AppDispatch } from '../store/store';
import { registerPushNotifications } from '../services/pushService';
import { fetchLibraryInfo, setLibraryInfo } from '../store/slices/libraryInfoSlice';

const MainLayout = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchLibraryInfo());
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          registerPushNotifications();
        }
      });
    }
    socketService.connect();

    socketService.on('newNotification', (notification) => {
      dispatch(addNotification(notification));
      toast.success(notification.message || 'New notification');

      // Browser Desktop Notification
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(notification.title || "Staff Update", {
          body: notification.message,
          icon: "/favicon.ico"
        });
      }
    });

    socketService.on('unreadCount', (count) => {
      dispatch(setUnreadCount(count));
    });

    socketService.on('BOOKS_UPDATED', () => {
      dispatch(fetchBooks({ page: 1, limit: 10 }));
      dispatch(fetchCategories());
      dispatch(fetchRacks());
      dispatch(fetchStatCards());
    });

    socketService.on('ISSUES_UPDATED', () => {
      dispatch(fetchStatCards());
    });

    socketService.on('REQUESTS_UPDATED', () => {
      dispatch(fetchStatCards());
    });

    socketService.on('FINES_UPDATED', () => {
      dispatch(fetchStatCards());
    });

    socketService.on('library_info_updated', (updatedConfig) => {
      dispatch(setLibraryInfo(updatedConfig));
    });

    return () => {
      // socketService.disconnect();
    };
  }, [dispatch]);

  return (
    <div className="min-h-screen overflow-x-hidden">
     
      <div className="fixed top-0 left-0 w-full z-50 bg-white">
        <Header />
        <Navbar />
      </div>

    
      <div className="pt-[140px] overflow-x-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
