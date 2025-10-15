import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Search, User, Sparkles, Menu, X } from 'lucide-react';

const Header = ({ 
  searchQuery, 
  setSearchQuery, 
  cartCount, 
  onCartOpen, 
  isHeaderVisible 
}) => {
  const headerVariants = {
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    },
    hidden: { 
      y: -100, 
      opacity: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  };

  const cartVariants = {
    initial: { scale: 1 },
    add: { 
      scale: [1, 1.2, 1],
      transition: {
        duration: 0.4,
        times: [0, 0.5, 1]
      }
    }
  };

  return (
    <motion.header 
      variants={headerVariants}
      initial="visible"
      animate={isHeaderVisible ? "visible" : "hidden"}
      className="bg-white/80 backdrop-blur-xl shadow-2xl fixed top-0 left-0 right-0 z-50 border-b border-white/20"
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div 
              className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl"
              animate={{ 
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Sparkles size={24} className="text-white" />
            </motion.div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                FashionStore
              </h1>
              <p className="text-xs text-gray-500">Premium Collection</p>
            </div>
          </motion.div>

          {/* Search Bar */}
          <motion.div 
            className="flex-1 max-w-2xl mx-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                placeholder="🔍 Search fashion items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-0 bg-white/70 backdrop-blur-sm focus:ring-2 focus:ring-purple-500 focus:bg-white shadow-lg transition-all duration-300"
              />
            </div>
          </motion.div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 rounded-2xl bg-white/70 backdrop-blur-sm shadow-lg"
            >
              <Menu size={24} className="text-gray-600" />
            </motion.button>

            {/* User Profile */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="hidden md:flex p-2 rounded-2xl bg-white/70 backdrop-blur-sm shadow-lg hover:bg-white transition-colors"
            >
              <User size={24} className="text-gray-600" />
            </motion.button>

            {/* Shopping Cart */}
            <motion.div 
              variants={cartVariants}
              initial="initial"
              animate={cartCount > 0 ? "add" : "initial"}
              className="relative"
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onCartOpen}
                className="p-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl hover:shadow-3xl transition-all duration-300"
              >
                <ShoppingCart size={24} />
              </motion.button>
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold shadow-lg border-2 border-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;