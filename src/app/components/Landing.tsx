import { useNavigate } from 'react-router';
import { Car, Shield, Users, DollarSign, Sparkles } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col items-center justify-between bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 text-white px-8 py-12">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl"></div>
          <div className="relative bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/20">
            <Car className="w-20 h-20" strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
          MovU
        </h1>
        <p className="text-2xl mb-3 font-medium">Smart Car Pooling</p>
        <p className="text-sm text-blue-100 mb-12">Taylor's University Community</p>

        <div className="grid grid-cols-3 gap-4 w-full mb-8">
          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-3 rounded-2xl mb-2 backdrop-blur-sm">
              <Shield className="w-6 h-6" />
            </div>
            <span className="text-xs text-blue-100">Safe</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-3 rounded-2xl mb-2 backdrop-blur-sm">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-xs text-blue-100">Affordable</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-white/10 p-3 rounded-2xl mb-2 backdrop-blur-sm">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xs text-blue-100">Community</span>
          </div>
        </div>
      </div>

      <div className="w-full space-y-4">
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-white text-blue-600 py-4 rounded-2xl font-bold shadow-2xl active:scale-95 transition-all hover:shadow-3xl flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Get Started
        </button>
        <p className="text-center text-xs text-blue-100 font-medium">
          Verified Students • Car Rides Only • Safe & Smart
        </p>
      </div>
    </div>
  );
}
