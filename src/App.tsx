// import StaffRoutes from './Routes'
import Header from './Layout/Header/Header'
import Navbar from './Layout/Navbar/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router'
import Books from './Pages/Books/Books'
// import Login from './Pages/Authentication/Login'
import Activity from './Pages/Activity/Activity'
import Analytics from './Pages/Analytics/Analytics'
import Dashboard from './Pages/Dashboard/Dashboard'
import Reading from './Pages/Reading/Reading'
import Racks from './Pages/Racks/Rack'
import Profile from './Pages/Profile/Profile'
const App = () => {
  return (
        <BrowserRouter>
            <Header/>
            <Navbar/>
            <Routes>
                {/* <Route path='/' element={<Login/>}/>   */}
                              <Route path="/" element={<Dashboard/>}/>
                <Route path="/books" element={<Books/>}/>
                <Route path="reading" element={<Reading/>}/>
                <Route path="/analytics" element={<Analytics/>}/>
                <Route path="/activity" element={<Activity/>}/>
                <Route path="/racks" element={<Racks/>}/>
                <Route path="/profile" element={<Profile/>}/>
            </Routes>
        </BrowserRouter>
  )
}

export default App