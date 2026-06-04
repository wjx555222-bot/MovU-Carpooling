import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, MapPin, Navigation, Clock, Users, DollarSign } from 'lucide-react';

export default function BookRide() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [pickupPoint, setPickupPoint] = useState('');
  const [dropPoint, setDropPoint] = useState('');
  const [passengers, setPassengers] = useState(1);

  const rideData: { [key: string]: any } = {
    '1': {
      driverName: 'Sarah Chen',
      from: 'Taylor\'s University',
      to: 'Subang Jaya LRT',
      pickupPoints: ['Main Campus', 'Block A', 'Library'],
      dropPoints: ['SS15', 'Subang Jaya LRT', 'Sunway'],
      time: '08:30 AM',
      baseFare: 15,
      totalPassengers: 3
    },
    '2': {
      driverName: 'Ahmad Haris',
      from: 'Taylor\'s Lakeside',
      to: 'KL Sentral',
      pickupPoints: ['Taylor\'s Lakeside', 'Block B', 'Hostel'],
      dropPoints: ['Mid Valley', 'KL Sentral', 'Bangsar'],
      time: '09:00 AM',
      baseFare: 24,
      totalPassengers: 3
    },
    '3': {
      driverName: 'Priya Kumar',
      from: 'Taylor\'s University',
      to: 'Sunway Pyramid',
      pickupPoints: ['Main Entrance', 'Block C', 'Cafe'],
      dropPoints: ['Sunway Pyramid', 'Sunway Medical', 'Mentari'],
      time: '10:15 AM',
      baseFare: 12,
      totalPassengers: 3
    }
  };

  const ride = rideData[id || '1'];
  const farePerPerson = Math.ceil(ride.baseFare / ride.totalPassengers);

  const handleBooking = () => {
    if (pickupPoint && dropPoint) {
      navigate('/tracking');
    }
  };

  return (
    <div className="h-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="bg-white px-4 py-4 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate(`/driver/${id}`)} className="p-2">
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Book Ride</h1>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 pb-32">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4">Ride Details</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-gray-500 text-xs">From</div>
                <div className="font-medium text-gray-900">{ride.from}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Navigation className="w-5 h-5 text-green-600" />
              <div>
                <div className="text-gray-500 text-xs">To</div>
                <div className="font-medium text-gray-900">{ride.to}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-orange-600" />
              <div>
                <div className="text-gray-500 text-xs">Time</div>
                <div className="font-medium text-gray-900">{ride.time}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4">Select Pickup Point</h2>
          <div className="space-y-2">
            {ride.pickupPoints.map((point: string) => (
              <button
                key={point}
                onClick={() => setPickupPoint(point)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                  pickupPoint === point
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MapPin className={`w-4 h-4 ${pickupPoint === point ? 'text-blue-600' : 'text-gray-400'}`} />
                  <span className={`font-medium ${pickupPoint === point ? 'text-blue-600' : 'text-gray-900'}`}>
                    {point}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4">Select Drop-off Point</h2>
          <div className="space-y-2">
            {ride.dropPoints.map((point: string) => (
              <button
                key={point}
                onClick={() => setDropPoint(point)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                  dropPoint === point
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Navigation className={`w-4 h-4 ${dropPoint === point ? 'text-green-600' : 'text-gray-400'}`} />
                  <span className={`font-medium ${dropPoint === point ? 'text-green-600' : 'text-gray-900'}`}>
                    {point}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4">Number of Passengers</h2>
          <div className="flex items-center justify-between">
            <button
              onClick={() => setPassengers(Math.max(1, passengers - 1))}
              className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-xl active:scale-95 transition-transform"
            >
              -
            </button>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-gray-600" />
              <span className="text-2xl font-bold text-gray-900">{passengers}</span>
            </div>
            <button
              onClick={() => setPassengers(Math.min(4, passengers + 1))}
              className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-xl active:scale-95 transition-transform"
            >
              +
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <DollarSign className="w-5 h-5 text-white" />
            <h2 className="font-semibold text-white">Fare Breakdown</h2>
          </div>
          <div className="space-y-2 text-white">
            <div className="flex justify-between text-sm">
              <span className="text-blue-100">Total Fare</span>
              <span className="font-semibold">RM {ride.baseFare}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-blue-100">Total Passengers</span>
              <span className="font-semibold">{ride.totalPassengers} students</span>
            </div>
            <div className="border-t border-blue-400 pt-2 mt-2">
              <div className="flex justify-between items-center">
                <span className="text-lg">Your Fare</span>
                <span className="text-2xl font-bold">RM {farePerPerson}</span>
              </div>
              <div className="text-xs text-blue-200 text-right mt-1">
                Auto-split fare
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <button
          onClick={handleBooking}
          disabled={!pickupPoint || !dropPoint}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold active:scale-95 transition-transform disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
