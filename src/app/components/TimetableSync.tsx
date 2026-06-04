import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Calendar, Clock, MapPin, Upload, CheckCircle, Sparkles, Car } from 'lucide-react';

export default function TimetableSync() {
  const navigate = useNavigate();
  const [isSynced, setIsSynced] = useState(false);
  const [matchedRides, setMatchedRides] = useState<any[]>([]);

  const sampleTimetable = [
    { day: 'Monday', time: '08:00 AM', course: 'Software Engineering', location: 'Block A' },
    { day: 'Monday', time: '02:00 PM', course: 'Database Systems', location: 'Block B' },
    { day: 'Wednesday', time: '10:00 AM', course: 'Web Development', location: 'Block A' },
    { day: 'Friday', time: '09:00 AM', course: 'Mobile Computing', location: 'Block C' }
  ];

  const handleSync = () => {
    setIsSynced(true);
    setMatchedRides([
      {
        id: '1',
        driver: 'Sarah Chen',
        route: 'Taylor\'s University',
        time: '07:45 AM',
        match: 95,
        reason: 'Same class time (08:00 AM)',
        course: 'Software Engineering',
        seats: 3,
        fare: 5
      },
      {
        id: '2',
        driver: 'Ahmad Haris',
        route: 'KL Sentral → Taylor\'s',
        time: '01:30 PM',
        match: 88,
        reason: 'Before your 02:00 PM class',
        course: 'Database Systems',
        seats: 2,
        fare: 8
      },
      {
        id: '3',
        driver: 'Priya Kumar',
        route: 'Subang → Taylor\'s',
        time: '09:15 AM',
        match: 92,
        reason: 'Perfect for 10:00 AM class',
        course: 'Web Development',
        seats: 4,
        fare: 4
      }
    ]);
  };

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col overflow-y-auto">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-6 shadow-lg">
        <button onClick={() => navigate('/home')} className="p-2 hover:bg-white/10 rounded-xl transition-colors mb-4">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Timetable Sync</h1>
        </div>
        <p className="text-blue-100 text-sm">Smart ride matching with your schedule</p>
      </div>

      <div className="flex-1 px-6 py-6">
        {!isSynced ? (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-xl p-6 border border-blue-100">
              <div className="text-center mb-6">
                <div className="inline-block bg-gradient-to-br from-blue-600 to-indigo-600 p-4 rounded-3xl mb-4">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">AI-Powered Matching</h2>
                <p className="text-gray-600">
                  Sync your class schedule to find car rides that match your timetable
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  How it works
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>Upload your class schedule or sync with Taylor's portal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>AI finds car rides matching your class times</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                    <span>Get notified about rides before each class</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={handleSync}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Upload className="w-5 h-5" />
                Sync Timetable
              </button>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4">Sample Schedule Preview</h3>
              <div className="space-y-3">
                {sampleTimetable.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900">{item.course}</span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        {item.day}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{item.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl shadow-lg p-6 border border-green-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-green-600 p-2 rounded-full">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Timetable Synced!</h2>
                  <p className="text-sm text-gray-600">Found {matchedRides.length} matching car rides</p>
                </div>
              </div>
            </div>

            <h3 className="font-semibold text-gray-900">Recommended Car Rides</h3>

            <div className="space-y-3">
              {matchedRides.map((ride) => (
                <div
                  key={ride.id}
                  onClick={() => navigate(`/driver/${ride.id}`)}
                  className="bg-white rounded-2xl shadow-lg p-5 active:scale-95 transition-all cursor-pointer border border-blue-100 hover:border-blue-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                        <Car className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{ride.driver}</h3>
                        <div className="text-xs text-gray-600">{ride.route}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600">RM{ride.fare}</div>
                      <div className="text-xs text-gray-500">{ride.seats} seats</div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3 mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-semibold text-blue-900">{ride.match}% Match</span>
                    </div>
                    <p className="text-sm text-blue-800">{ride.reason}</p>
                    <p className="text-xs text-blue-600 mt-1">For: {ride.course}</p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{ride.time}</span>
                    </div>
                    <button className="text-blue-600 font-semibold">
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsSynced(false)}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-2xl font-semibold active:scale-95 transition-all"
            >
              Re-sync Timetable
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
