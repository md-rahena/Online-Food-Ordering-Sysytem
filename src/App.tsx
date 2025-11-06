import { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import FoodMenu from './components/FoodMenu';
import Cart from './components/Cart';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import MenuPage from './pages/MenuPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import type { Product } from './lib/supabase';

type Page = 'home' | 'menu' | 'contact' | 'checkout' | 'login' | 'signup' | 'profile';

function App() {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState<Array<{ product: Product; quantity: number }>>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  useEffect(() => {
    if (!user) {
      setCartItems([]);
    }
  }, [user]);

  const handleAddToCart = (product: Product) => {
    if (!user) {
      setShowLoginPrompt(true);
      setTimeout(() => setShowLoginPrompt(false), 3000);
      return;
    }
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCurrentPage('checkout');
  };

  const handleCheckoutComplete = () => {
    setCartItems([]);
    setCurrentPage('home');
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToFoods = () => {
    setCurrentPage('menu');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        cartCount={totalItems}
        onCartClick={() => setIsCartOpen(true)}
        currentPage={currentPage === 'checkout' ? 'cart' : currentPage}
        onNavigate={handleNavigate}
      />

      {currentPage === 'checkout' ? (
        <CheckoutPage
          items={cartItems}
          onBack={() => setIsCartOpen(true)}
          onComplete={handleCheckoutComplete}
        />
      ) : currentPage === 'contact' ? (
        <ContactPage />
      ) : currentPage === 'menu' ? (
        <MenuPage onAddToCart={handleAddToCart} />
      ) : currentPage === 'login' ? (
        <LoginPage onNavigate={handleNavigate} />
      ) : currentPage === 'signup' ? (
        <SignupPage onNavigate={handleNavigate} />
      ) : currentPage === 'profile' ? (
        <ProfilePage onNavigate={handleNavigate} />
      ) : (
        <>
          <Hero onOrderClick={scrollToFoods} onSeeAllClick={scrollToFoods} />
          <FoodMenu onAddToCart={handleAddToCart} />
        </>
      )}

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      {showLoginPrompt && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3">
            <span className="font-medium">Please sign in to add items to cart</span>
            <button
              onClick={() => handleNavigate('login')}
              className="bg-white text-orange-600 px-4 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors"
            >
              Sign In
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
