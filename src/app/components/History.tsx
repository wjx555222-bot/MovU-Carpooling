import { useState } from 'react';
import { MapPin, Navigation, Calendar, Star, DollarSign } from 'lucide-react';
import BottomNav from './BottomNav';

export default function History() {
  const [selectedRide, setSelectedRide] = useState<string | null>(null);

  const rideHistory = [
    {
      id: '1',
      driverName: 'Sarah Chen',
      date: 'May 25, 2026',
      time: '08:30 AM',
      from: 'Taylor\'s University',
      to: 'Subang Jaya LRT',
      pickup: 'Main Campus',
      dropoff: 'Subang Jaya LRT',
      status: 'completed',
      fare: 5,
      rating: 5,
      carModel: 'Honda Civic',
      plateNumber: 'WXY 1234'
    },
    {
      id: '2',
      driverName: 'Ahmad Haris',
      date: 'May 24, 2026',
      time: '09:00 AM',
      from: 'Taylor\'s Lakeside',
      to: 'KL Sentral',
      pickup: 'Taylor\'s Lakeside',
      dropoff: 'KL Sentral',
      status: 'completed',
      fare: 8,
      rating: 5,
      carModel: 'Toyota Vios',
      plateNumber: 'ABC 5678'
    },
    {
      id: '3',
      driverName: 'Priya Kumar',
      date: 'May 23, 2026',
      time: '10:15 AM',
      from: 'Taylor\'s University',
      to: 'Sunway Pyramid',
      pickup: 'Main Entrance',
      dropoff: 'Sunway Pyramid',
      status: 'completed',
      fare: 4,
      rating: 4,
      carModel: 'Perodua Myvi',
      plateNumber: 'DEF 9012'
    },
    {
      id: '4',
      driverName: 'Sarah Chen',
      date: 'May 22, 2026',
      time: '08:30 AM',
      from: 'Taylor\'s University',
      to: 'Subang Jaya LRT',
      pickup: 'Block A',
      dropoff: 'SS15',
      status: 'completed',
      fare: 5,
      rating: 5,
      carModel: 'Honda Civic',
      plateNumber: 'WXY 1234'
    },
    {
      id: '5',
      driverName: 'Ahmad Haris',
      date: 'May 21, 2026',
      time: '02:30 PM',
      from: 'KL Sentral',
      to: 'Taylor\'s University',
      pickup: 'KL Sentral',
      dropoff: 'Main Campus',
      status: 'completed',
      fare: 8,
      rating: 5,
      carModel: 'Toyota Vios',
      plateNumber: 'ABC 5678'
    }
  ];

  if (selectedRide) {
    const ride = rideHistory.find(r => r.id === selectedRide);
    if (!ride) return null;

    return (
      <div className="h-full bg-gray-50 flex flex-col">
        <div className="bg-white px-4 py-4 shadow-sm">
          <button
            onClick={() => setSelectedRide(null)}
            className="text-blue-600 font-medium mb-2"
          >
            ← Back
          </button>
          <h1 className="text-xl font-bold text-gray-900">Ride Details</h1>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 pb-24">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-xl">
                  {ride.driverName.charAt(0)}
                </span>
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-gray-900">{ride.driverName}</h2>
                <p className="text-sm text-gray-600">
                  {ride.carModel} • {ride.plateNumber}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold">{ride.rating}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">
                  {ride.date} • {ride.time}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <div className="text-xs text-gray-500">Pickup</div>
                    <div className="font-medium text-gray-900">{ride.from}</div>
                    <div className="text-xs text-gray-600">{ride.pickup}</div>
                  </div>
                </div>
                <div className="border-l-2 border-dashed border-gray-300 h-4 ml-2"></div>
                <div className="flex items-start gap-3">
                  <Navigation className="w-5 h-5 text-green-600 mt-1" />
                  <div>
                    <div className="text-xs text-gray-500">Drop-off</div>
                    <div className="font-medium text-gray-900">{ride.to}</div>
                    <div className="text-xs text-gray-600">{ride.dropoff}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">Fare Paid</span>
              </div>
              <span className="text-2xl font-bold text-blue-600">RM {ride.fare}</span>
            </div>
          </div>

          <div className="bg-green-50 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <span className="font-semibold text-green-900">Completed</span>
            </div>
            <p className="text-sm text-green-700">
              This ride was completed successfully on {ride.date}
            </p>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      <div className="bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Ride History</h1>
        <p className="text-sm text-gray-600 mt-1">{rideHistory.length} total rides</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-24">
        <div className="space-y-3">
          {rideHistory.map((ride) => (
            <div
              key={ride.id}
              onClick={() => setSelectedRide(ride.id)}
              className="bg-white rounded-2xl shadow p-4 active:scale-95 transition-transform cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">
                      {ride.driverName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{ride.driverName}</h3>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Calendar className="w-3 h-3" />
                      <span>{ride.date}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-blue-600">RM {ride.fare}</div>
                  <div className="flex items-center gap-1 justify-end">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs text-gray-600">{ride.rating}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span className="text-gray-900 truncate">{ride.from}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-green-600" />
                  <span className="text-gray-900 truncate">{ride.to}</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">{ride.time}</span>
                  <span className="text-green-600 font-medium bg-green-50 px-2 py-1 rounded">
                    Completed
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
