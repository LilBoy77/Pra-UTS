import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import Cars from './components/Cars';
import clothesData from './data/clothesData.json';

function App() {
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Header hide/show on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Calculate total items count
  const cartCount = Object.values(cartItems).reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (item) => {
    setCartItems(prev => {
      const existingItem = prev[item.id];
      if (existingItem) {
        return {
          ...prev,
          [item.id]: {
            ...existingItem,
            quantity: existingItem.quantity + 1
          }
        };
      } else {
        return {
          ...prev,
          [item.id]: {
            ...item,
            quantity: 1
          }
        };
      }
    });
  };

  const handleIncreaseQuantity = (itemId) => {
    setCartItems(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        quantity: prev[itemId].quantity + 1
      }
    }));
  };

  const handleDecreaseQuantity = (itemId) => {
    setCartItems(prev => {
      const currentItem = prev[itemId];
      if (currentItem.quantity > 1) {
        return {
          ...prev,
          [itemId]: {
            ...currentItem,
            quantity: currentItem.quantity - 1
          }
        };
      } else {
        const newCart = { ...prev };
        delete newCart[itemId];
        return newCart;
      }
    });
  };

  const handleRemoveItem = (itemId) => {
    setCartItems(prev => {
      const newCart = { ...prev };
      delete newCart[itemId];
      return newCart;
    });
  };

  const handleClearCart = () => {
    setCartItems({});
  };

  const filteredClothes = clothesData.clothes.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.color.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <Header 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cartCount}
        onCartOpen={() => setIsCartOpen(true)}
        isHeaderVisible={isHeaderVisible}
      />

      {/* Main Content */}
      <main className="pt-24">
        <Cars 
          clothes={filteredClothes} 
          onAddToCart={handleAddToCart}
        />
      </main>

      {/* Cart Sidebar */}
      <CartSidebar
        isCartOpen={isCartOpen}
        onCartClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onIncreaseQuantity={handleIncreaseQuantity}
        onDecreaseQuantity={handleDecreaseQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;