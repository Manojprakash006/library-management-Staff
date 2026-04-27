import Header from './Header/Header';
import Navbar from './Navbar/Navbar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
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
