import { ShoppingCart, User, Heart, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ cartCount, onCartClick, currentPage, onNavigate }: HeaderProps) {
  const { user, profile } = useAuth();
  return (
    <header className="bg-white/90 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-orange-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => onNavigate('home')} className="flex items-center space-x-2 hover:scale-105 transition-transform">
            <div className="w-11 h-11 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full flex items-center justify-center shadow-md">
              <Heart className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">BiteMe Bistro</span>
              <p className="text-xs text-gray-500 -mt-1">Made with ♥</p>
            </div>
          </button>

          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => onNavigate('home')} className={`font-medium transition-colors ${currentPage === 'home' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
              Home
            </button>
            <button onClick={() => onNavigate('menu')} className={`font-medium transition-colors ${currentPage === 'menu' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
              Menu
            </button>
            {user && (
              <button onClick={onCartClick} className={`font-medium transition-colors ${currentPage === 'cart' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
                Cart
              </button>
            )}
            <button onClick={() => onNavigate('contact')} className={`font-medium transition-colors ${currentPage === 'contact' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>
              Contact
            </button>
          </nav>

          <div className="flex items-center space-x-3">
            {user && (
              <button
                onClick={onCartClick}
                className="relative p-2 hover:bg-orange-50 rounded-full transition-all hover:scale-110"
              >
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-orange-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-md animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>
            )}
            {user ? (
              <button
                onClick={() => onNavigate('profile')}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full hover:from-orange-600 hover:to-pink-600 transition-all hover:scale-105 shadow-md"
              >
                <User className="w-5 h-5" />
                <span className="hidden sm:inline font-medium">{profile?.full_name || 'Profile'}</span>
              </button>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full hover:from-orange-600 hover:to-pink-600 transition-all hover:scale-105 shadow-md"
              >
                <LogIn className="w-5 h-5" />
                <span className="hidden sm:inline font-medium">Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
