import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Navigation, Search, Star, Users } from 'lucide-react';
import BottomNav from './BottomNav';

export default function SearchRide() {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [showResults, setShowResults] = useState(false);

  const availableRides = [
    {
      id: '1',
      driverName: 'Sarah Chen',
      rating: 4.8,
      rides: 45,
      from: 'Taylor\'s University',
      to: 'Subang Jaya LRT',
      pickupPoints: ['Main Campus', 'Block A', 'Library'],
      dropPoints: ['SS15', 'Subang Jaya LRT', 'Sunway'],
      time: '08:30 AM',
      date: 'Today',
      seats: 3,
      fare: 5,
      match: 95
    },
    {
      id: '2',
      driverName: 'Ahmad Haris',
      rating: 4.9,
      rides: 78,
      from: 'Taylor\'s Lakeside',
      to: 'KL Sentral',
      pickupPoints: ['Taylor\'s Lakeside', 'Block B', 'Hostel'],
      dropPoints: ['Mid Valley', 'KL Sentral', 'Bangsar'],
      time: '09:00 AM',
      date: 'Today',
      seats: 2,
      fare: 8,
      match: 87
    },
    {
      id: '3',
      driverName: 'Priya Kumar',
      rating: 4.7,
      rides: 32,
      from: 'Taylor\'s University',
      to: 'Sunway Pyramid',
      pickupPoints: ['Main Entrance', 'Block C', 'Cafe'],
      dropPoints: ['Sunway Pyramid', 'Sunway Medical', 'Mentari'],
      time: '10:15 AM',
      date: 'Today',
      seats: 4,
      fare: 4,
      match: 92
    }
  ];

  const handleSearch = () => {
    if (pickup && destination) {
      setShowResults(true);
    }
  };

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-6 shadow-lg">
        <button onClick={() => navigate('/home')} className="p-2 hover:bg-white/10 rounded-xl transition-colors mb-3">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
            <Search className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Find Car Ride</h1>
            <p className="text-xs text-blue-100">Car pooling only</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
            <input
              type="text"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="Pickup location"
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <div className="relative">
            <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-600" />
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Destination"
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <button
            onClick={handleSearch}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <Search className="w-5 h-5" />
            Search Rides
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-24">
        {showResults ? (
          <>
            <h2 className="font-semibold text-gray-900 mb-3">
              {availableRides.length} rides found
            </h2>
            <div className="space-y-3">
              {availableRides.map((ride) => (
                <div
                  key={ride.id}
                  onClick={() => navigate(`/driver/${ride.id}`)}
                  className="bg-white rounded-2xl shadow p-4 active:scale-95 transition-transform cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold">
                          {ride.driverName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{ride.driverName}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span>{ride.rating}</span>
                          <span>•</span>
                          <span>{ride.rides} rides</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600">RM{ride.fare}</div>
                      <div className="text-xs text-gray-500">per person</div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-gray-900">{ride.from}</div>
                        <div className="text-xs text-gray-500">
                          Pickup: {ride.pickupPoints.join(', ')}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <Navigation className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-gray-900">{ride.to}</div>
                        <div className="text-xs text-gray-500">
                          Drop-off: {ride.dropPoints.join(', ')}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{ride.seats} seats</span>
                      </div>
                      <div>{ride.time}</div>
                    </div>
                    <div className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                      {ride.match}% match
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center px-8">
            <Search className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Find Your Ride</h3>
            <p className="text-sm text-gray-600">
              Enter your pickup and destination to see available rides
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
