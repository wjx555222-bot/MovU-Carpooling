import { useNavigate } from 'react-router';
import { CheckCircle, Mail, Phone, CreditCard, MapPin, Settings, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import BottomNav from './BottomNav';

export default function Profile() {
  const navigate = useNavigate();

  const savedLocations = [
    { id: 1, name: 'Home', address: '123 Jalan Subang, Subang Jaya' },
    { id: 2, name: 'University', address: 'Taylor\'s University, Subang Jaya' }
  ];

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 pt-12 pb-8">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-3xl">J</span>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1">John Doe</h1>
              <div className="flex items-center gap-2 text-sm text-blue-100">
                <CheckCircle className="w-4 h-4" />
                <span>Verified Student</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 -mt-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <h2 className="font-semibold text-gray-900 mb-4">Account Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Email</div>
                  <div className="font-medium text-gray-900">john.doe@taylors.edu.my</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Student ID</div>
                  <div className="font-medium text-gray-900">0123456789</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Phone</div>
                  <div className="font-medium text-gray-900">+60 12-345 6789</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 mb-6">
            <h2 className="font-semibold text-gray-900 mb-4">Saved Locations</h2>
            <div className="space-y-3">
              {savedLocations.map((location) => (
                <div key={location.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{location.name}</div>
                    <div className="text-sm text-gray-600">{location.address}</div>
                  </div>
                </div>
              ))}
              <button className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-blue-600 font-medium hover:border-blue-600 transition-colors">
                + Add Location
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow mb-6">
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 active:scale-95 transition-all rounded-t-2xl">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-gray-600" />
                <span className="font-medium text-gray-900">Settings</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <div className="border-t border-gray-100"></div>
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 active:scale-95 transition-all">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-gray-600" />
                <span className="font-medium text-gray-900">Help & Support</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <div className="border-t border-gray-100"></div>
            <button
              onClick={() => navigate('/')}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 active:scale-95 transition-all rounded-b-2xl"
            >
              <div className="flex items-center gap-3">
                <LogOut className="w-5 h-5 text-red-600" />
                <span className="font-medium text-red-600">Logout</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="text-center text-sm text-gray-500 mb-6">
            <p>MovU v1.0.0</p>
            <p>Taylor's University Carpooling</p>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
