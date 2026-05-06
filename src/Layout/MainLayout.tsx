import Header from './Header/Header';
import Navbar from './Navbar/Navbar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="min-h-screen">
      <div className="sticky top-0 z-0">
        <Header />
      </div>
      <Navbar />   
      <div className="overflow-auto">
      <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
