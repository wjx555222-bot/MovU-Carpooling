import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Star, CheckCircle, Car, Shield, Calendar } from 'lucide-react';

export default function DriverInfo() {
  const navigate = useNavigate();
  const { id } = useParams();

  const driverData: { [key: string]: any } = {
    '1': {
      name: 'Sarah Chen',
      rating: 4.8,
      totalRides: 45,
      joinDate: 'Jan 2025',
      verified: true,
      carModel: 'Honda Civic 2020',
      carColor: 'Silver',
      plateNumber: 'WXY 1234',
      badges: ['Safe Driver', 'Punctual', 'Friendly'],
      reviews: [
        { user: 'John D.', rating: 5, comment: 'Very punctual and friendly!', date: '2 days ago' },
        { user: 'Amy L.', rating: 5, comment: 'Safe driver, smooth ride.', date: '5 days ago' },
        { user: 'Mike T.', rating: 4, comment: 'Good experience overall.', date: '1 week ago' }
      ]
    },
    '2': {
      name: 'Ahmad Haris',
      rating: 4.9,
      totalRides: 78,
      joinDate: 'Oct 2024',
      verified: true,
      carModel: 'Toyota Vios 2021',
      carColor: 'White',
      plateNumber: 'ABC 5678',
      badges: ['Top Rated', 'Safe Driver', 'Experienced'],
      reviews: [
        { user: 'Lisa K.', rating: 5, comment: 'Excellent driver!', date: '1 day ago' },
        { user: 'David W.', rating: 5, comment: 'Very professional.', date: '3 days ago' }
      ]
    },
    '3': {
      name: 'Priya Kumar',
      rating: 4.7,
      totalRides: 32,
      joinDate: 'Feb 2025',
      verified: true,
      carModel: 'Perodua Myvi 2022',
      carColor: 'Blue',
      plateNumber: 'DEF 9012',
      badges: ['Friendly', 'Punctual'],
      reviews: [
        { user: 'Sarah M.', rating: 5, comment: 'Great conversation!', date: '4 days ago' },
        { user: 'Tom H.', rating: 4, comment: 'Nice ride.', date: '1 week ago' }
      ]
    }
  };

  const driver = driverData[id || '1'];

  return (
    <div className="h-full bg-gray-50 flex flex-col overflow-y-auto">
      <div className="bg-white px-4 py-4 shadow-sm">
        <button onClick={() => navigate('/search')} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="flex-1 px-6 py-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-2xl">
                {driver.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold text-gray-900">{driver.name}</h1>
                {driver.verified && (
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                )}
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold text-gray-900">{driver.rating}</span>
                <span className="text-gray-500">({driver.totalRides} rides)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Joined {driver.joinDate}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {driver.badges.map((badge: string, index: number) => (
              <span
                key={index}
                className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Car className="w-5 h-5 text-gray-700" />
            <h2 className="font-semibold text-gray-900">Vehicle Details</h2>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Model</span>
              <span className="font-medium text-gray-900">{driver.carModel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Color</span>
              <span className="font-medium text-gray-900">{driver.carColor}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Plate Number</span>
              <span className="font-medium text-gray-900">{driver.plateNumber}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-24">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-gray-700" />
            <h2 className="font-semibold text-gray-900">Reviews</h2>
          </div>
          <div className="space-y-4">
            {driver.reviews.map((review: any, index: number) => (
              <div key={index} className="border-b border-gray-100 pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{review.user}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium">{review.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-1">{review.comment}</p>
                <span className="text-xs text-gray-400">{review.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <button
          onClick={() => navigate(`/book/${id}`)}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold active:scale-95 transition-transform"
        >
          Book This Ride
        </button>
      </div>
    </div>
  );
}
