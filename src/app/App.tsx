import { BrowserRouter, Routes, Route } from 'react-router';
import Landing from './components/Landing';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import TimetableSync from './components/TimetableSync';
import SearchRide from './components/SearchRide';
import DriverInfo from './components/DriverInfo';
import BookRide from './components/BookRide';
import RideTracking from './components/RideTracking';
import Messages from './components/Messages';
import History from './components/History';
import Profile from './components/Profile';

export default function App() {
  return (
    <div className="size-full flex items-center justify-center bg-gray-100">
      {/* Mobile Container - iPhone size */}
      <div className="w-[375px] h-[812px] bg-white shadow-2xl overflow-hidden relative">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/home" element={<Home />} />
            <Route path="/timetable" element={<TimetableSync />} />
            <Route path="/search" element={<SearchRide />} />
            <Route path="/driver/:id" element={<DriverInfo />} />
            <Route path="/book/:id" element={<BookRide />} />
            <Route path="/tracking" element={<RideTracking />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/history" element={<History />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
}