import Header from './Header/Header';
import Navbar from './Navbar/Navbar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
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
