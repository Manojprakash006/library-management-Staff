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

    socketService.on('unreadCount', (count) => {
      dispatch(setUnreadCount(count));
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

    
      <div className="pt-32 overflow-x-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
