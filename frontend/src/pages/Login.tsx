import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('sophia@example.com');
  const [password, setPassword] = useState('••••••••');
  const [loading, setLoading] = useState(false);
  const { login, loginAsDemo } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      login(email, password);
      showToast('Welcome back to Aura Jewels!');
      setLoading(false);
      navigate('/');
    }, 400);
  };

  const handleDemoLogin = () => {
    loginAsDemo();
    showToast('Signed in as VIP Patron: Sophia Reynolds');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <h2 className="text-3xl font-serif text-maroon-800 tracking-wider">
          Sign In to <span className="text-gold-500">AURA</span>
        </h2>
        <p className="mt-2 text-xs md:text-sm text-gray-600 font-light">
          Access your wishlist, order history, and exclusive privilege club.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-xl border border-gray-100 rounded-2xl sm:px-10 space-y-6">
          
          {/* Quick Demo Access for Client Presentation */}
          <div className="bg-cream-100 p-4 rounded-xl border border-gold-300/80 text-center">
            <span className="text-xs font-serif font-bold text-maroon-800 block mb-1 flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-gold-600" /> Client Demo Presentation
            </span>
            <p className="text-[11px] text-gray-500 mb-3 font-light">
              Click below for instant one-click VIP login with pre-loaded address & order history.
            </p>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full bg-gold-500 hover:bg-gold-600 text-white py-2.5 px-4 rounded-lg text-xs uppercase tracking-wider font-semibold shadow-xs transition-colors cursor-pointer"
            >
              One-Click Demo Login (Sophia Reynolds)
            </button>
          </div>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-3 text-[11px] text-gray-400 uppercase font-medium">Or enter credentials</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-10 focus:outline-none focus:border-gold-500 text-xs"
                  placeholder="name@example.com"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-10 focus:outline-none focus:border-gold-500 text-xs"
                  placeholder="••••••••"
                />
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-maroon-800 hover:bg-maroon-900 text-white py-3 px-4 uppercase tracking-widest text-xs font-semibold rounded-lg transition-colors flex justify-center items-center group shadow-md cursor-pointer"
              >
                {loading ? 'Signing In...' : (
                  <>
                    Sign In <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="border-t border-gray-100 pt-4 text-center">
            <p className="text-xs text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="text-gold-600 font-semibold hover:underline">
                Create Free Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
