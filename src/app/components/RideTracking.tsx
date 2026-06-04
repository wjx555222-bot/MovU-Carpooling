import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Phone, MessageCircle, MapPin, Clock, AlertCircle, Radio, Shield, Car, Navigation, CheckCircle } from 'lucide-react';

export default function RideTracking() {
  const navigate = useNavigate();
  const [showSOS, setShowSOS] = useState(false);
  const [safetyChecks, setSafetyChecks] = useState({
    driverVerified: true,
    locationSharing: true,
    emergencyContactsNotified: true,
    routeMonitoring: true
  });

  const handleSOSClick = () => {
    setShowSOS(true);
  };

  const handleSOSCancel = () => {
    setShowSOS(false);
  };

  const handleSOSConfirm = () => {
    alert('🚨 EMERGENCY ACTIVATED\n\n✓ Campus Security Alerted\n✓ Live Location Shared\n✓ Emergency Contacts Notified\n✓ Ride Details Recorded\n\nHelp is on the way!');
    setShowSOS(false);
  };

  return (
    <div className="h-full bg-gray-50 flex flex-col relative">
      {/* Enhanced Map Section */}
      <div className="h-1/2 bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 relative overflow-hidden">
        {/* Animated Map Background */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse delay-1000"></div>

          {/* Route Path */}
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M 50 180 Q 100 120, 150 100 T 280 80"
              stroke="white"
              strokeWidth="3"
              strokeDasharray="10,5"
              fill="none"
              opacity="0.3"
            />
          </svg>

          {/* Location Markers */}
          <div className="absolute top-1/3 left-1/4">
            <div className="relative">
              <div className="w-4 h-4 bg-blue-400 rounded-full animate-ping absolute"></div>
              <MapPin className="w-6 h-6 text-white relative" fill="white" />
            </div>
          </div>

          <div className="absolute bottom-1/3 right-1/4">
            <div className="relative">
              <div className="w-4 h-4 bg-green-400 rounded-full animate-ping absolute"></div>
              <Navigation className="w-6 h-6 text-white relative" fill="white" />
            </div>
          </div>

          {/* Moving Car Icon */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="relative animate-bounce">
              <Car className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>

        {/* Live Location Banner */}
        <div className="absolute top-4 left-4 right-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-2xl p-4 backdrop-blur-sm border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white/20 p-2 rounded-full">
              <Radio className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-white">Live GPS Tracking Active</div>
              <div className="text-xs text-green-100">
                Location shared with emergency contacts
              </div>
            </div>
          </div>
        </div>

        {/* ETA Card */}
        <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">12 min</div>
              <div className="text-xs text-gray-600">ETA</div>
            </div>
            <div className="text-center border-x border-gray-200">
              <div className="text-2xl font-bold text-indigo-600">3.2 km</div>
              <div className="text-xs text-gray-600">Distance</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">08:25</div>
              <div className="text-xs text-gray-600">Pickup</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Content Section */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-6 shadow-2xl overflow-y-auto">
        <div className="p-6">
          {/* Driver Info */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4 mb-4 border border-blue-100">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Sarah Chen</h2>
                  <div className="text-sm text-gray-600 flex items-center gap-1">
                    <Car className="w-3 h-3" />
                    Honda Civic • WXY 1234
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-3 bg-blue-600 text-white rounded-full active:scale-95 transition-transform shadow-lg">
                  <Phone className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate('/messages')}
                  className="p-3 bg-indigo-600 text-white rounded-full active:scale-95 transition-transform shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Route Details */}
          <div className="bg-gray-50 rounded-2xl p-4 mb-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-blue-600 p-2 rounded-full">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium">Pickup Point</div>
                  <div className="font-semibold text-gray-900">Taylor's University - Main Campus</div>
                </div>
              </div>
              <div className="border-l-2 border-dashed border-gray-300 h-6 ml-4"></div>
              <div className="flex items-start gap-3">
                <div className="bg-green-600 p-2 rounded-full">
                  <Navigation className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium">Drop-off Point</div>
                  <div className="font-semibold text-gray-900">Subang Jaya LRT Station</div>
                </div>
              </div>
            </div>
          </div>

          {/* Auto Safety Check */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 mb-4 border border-green-200">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-green-600" />
              <h3 className="font-bold text-gray-900">Auto Safety Check</h3>
            </div>
            <div className="space-y-2">
              {Object.entries(safetyChecks).map(([key, value]) => (
                <div key={key} className="flex items-center gap-2 text-sm">
                  <CheckCircle className={`w-4 h-4 ${value ? 'text-green-600' : 'text-gray-400'}`} />
                  <span className={value ? 'text-green-900' : 'text-gray-500'}>
                    {key === 'driverVerified' && 'Driver Verified'}
                    {key === 'locationSharing' && 'Live Location Active'}
                    {key === 'emergencyContactsNotified' && 'Emergency Contacts Ready'}
                    {key === 'routeMonitoring' && 'Route Monitoring Active'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Ride Status */}
          <div className="bg-blue-50 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <h3 className="font-semibold text-gray-900">Ride Status</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-900 font-medium">Driver en route to pickup point</span>
              </div>
              <div className="text-xs text-gray-600 ml-4">
                Estimated pickup time: 08:25 AM
              </div>
            </div>
          </div>

          {/* Emergency SOS Button */}
          <button
            onClick={handleSOSClick}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-2xl active:scale-95 transition-all border-2 border-red-700 mb-2"
          >
            <div className="bg-white/20 p-2 rounded-full">
              <AlertCircle className="w-6 h-6" />
            </div>
            <span className="text-lg">EMERGENCY SOS</span>
          </button>
          <p className="text-xs text-center text-gray-500 font-medium">
            One-tap emergency assistance • Campus security • 24/7
          </p>
        </div>
      </div>

      {/* Enhanced SOS Modal */}
      {showSOS && (
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-6 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <div className="text-center mb-6">
              <div className="relative inline-block mb-4">
                <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-10 h-10 text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Emergency SOS</h2>
              <p className="text-gray-600">
                Activate emergency protocol?
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-4 mb-6 border border-red-200">
              <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Emergency Actions:
              </h3>
              <ul className="space-y-2 text-sm text-red-900">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-red-600" />
                  <span>Alert Taylor's Campus Security immediately</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-red-600" />
                  <span>Share live GPS location continuously</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-red-600" />
                  <span>Notify all emergency contacts</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-red-600" />
                  <span>Record and save all ride details</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleSOSConfirm}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-2xl font-bold active:scale-95 transition-all shadow-lg"
              >
                🚨 ACTIVATE EMERGENCY
              </button>
              <button
                onClick={handleSOSCancel}
                className="w-full bg-gray-100 text-gray-700 py-4 rounded-2xl font-semibold active:scale-95 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
