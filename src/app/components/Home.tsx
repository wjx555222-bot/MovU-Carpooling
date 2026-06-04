import { useNavigate } from 'react-router';
import { Search, Calendar, CheckCircle, Car, Sparkles, Clock } from 'lucide-react';
import BottomNav from './BottomNav';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col">
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 text-white px-6 pt-12 pb-10 rounded-b-[3rem] shadow-xl">
          <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
          <div className="flex items-center gap-2 text-sm text-blue-100">
            <CheckCircle className="w-4 h-4" />
            <span>Verified Taylor's Student</span>
          </div>
        </div>

        <div className="px-6 -mt-8">
          <div className="bg-white rounded-3xl shadow-2xl p-6 mb-6 border border-blue-100">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Car className="w-5 h-5 text-blue-600" />
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <button
                onClick={() => navigate('/search')}
                className="flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl p-5 active:scale-95 transition-all shadow-lg"
              >
                <Search className="w-8 h-8 mb-2" />
                <span className="text-sm font-semibold">Find Car Ride</span>
              </button>
              <button
                onClick={() => navigate('/history')}
                className="flex flex-col items-center justify-center bg-gradient-to-br from-gray-700 to-gray-600 text-white rounded-2xl p-5 active:scale-95 transition-all shadow-lg"
              >
                <Clock className="w-8 h-8 mb-2" />
                <span className="text-sm font-semibold">My Rides</span>
              </button>
            </div>
            <button
              onClick={() => navigate('/timetable')}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl p-4 active:scale-95 transition-all shadow-lg"
            >
              <Sparkles className="w-5 h-5" />
              <span className="font-semibold">Sync Timetable - AI Match</span>
            </button>
          </div>

          <div className="mb-6">
            <h2 className="font-bold text-gray-900 mb-3">Recent Activity</h2>
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="text-center">
                <div className="inline-block bg-gray-100 p-4 rounded-full mb-3">
                  <Car className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 text-sm">
                  No recent car rides. Start by finding a ride!
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-5 shadow-lg">
              <div className="flex items-start gap-3">
                <div className="bg-white/20 p-2 rounded-xl">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Smart Tip</h3>
                  <p className="text-sm text-blue-100">
                    Sync your timetable to get AI-matched car rides that fit your class schedule perfectly!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
