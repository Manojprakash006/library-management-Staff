import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import type { RootState } from './store/store';
import MainLayout from './Layout/MainLayout'
import Books from './Pages/Books/Books'
import Login from './Pages/Authentication/Login'
import Activity from './Pages/Activity/Activity'
import Analytics from './Pages/Analytics/Analytics'
import Dashboard from './Pages/Dashboard/Dashboard'
import Reading from './Pages/Reading/Reading'
import Racks from './Pages/Racks/Rack'
import Profile from './Pages/Profile/Profile'
import Notifications from './Pages/Notifications/Notifications'
import Members from './Pages/Members/Members'
import IssuedBooks from './Pages/Issued/IssuedBooks'
import LeaveManagement from './Pages/LeaveManagement/LeaveManagement'
import BooksRequest from './Pages/Requests/BooksRequest'
import Payment from './Pages/Payment/Payment'

const AppContent = () => {
  const { user, token } = useSelector((state: RootState) => state.auth);
  // Redux state OR valid localStorage token
  const isAuthenticated = Boolean(user) || Boolean(token) || Boolean(localStorage.getItem('staffToken'));

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <MainLayout /> : <Navigate to="/login" replace />}>
        {/* Default route when accessed is mapped to dashboard */}
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="books" element={<Books />} />
        <Route path="reading" element={<Reading />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="activity" element={<Activity />} />
        <Route path="racks" element={<Racks />} />
        <Route path="profile" element={<Profile />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="members" element={<Members />} />
        <Route path="issued" element={<IssuedBooks />} />
        <Route path="leaves" element={<LeaveManagement />} />
        <Route path="requests" element={<BooksRequest />} />
        <Route path="payments" element={<Payment />} />
      </Route>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <AppContent />
    </BrowserRouter>
  )
}

export default App