import Header from './Header/Header';
import Navbar from './Navbar/Navbar';
import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { socketService } from '../api/socketService';
import { addNotification, setUnreadCount } from '../store/slices/notificationsSlice';
import toast from 'react-hot-toast';

const MainLayout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    socketService.connect();

    socketService.on('newNotification', (notification) => {
      dispatch(addNotification(notification));
      toast.success(notification.message || 'New notification');
    });

    socketService.on('unreadCount', (data) => {
      dispatch(setUnreadCount(data.count));
    });

    return () => {
      // socketService.disconnect();
    };
  }, [dispatch]);

  return (
    
    <div className="min-h-screen overflow-x-hidden">
      <div className="sticky top-0 z-50">
        <Header />
      </div>
      <Navbar />
      <div className="overflow-x-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
