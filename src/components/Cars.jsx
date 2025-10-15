import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  MessageCircle, 
  ShoppingCart, 
  Info, 
  X,
  Star,
  Tag,
  Package,
  Sparkles,
  Clock,
  Shield,
  Send,
  Zap,
  Truck,
  Award,
  CheckCircle,
  Users,
  TrendingUp,
  Eye
} from 'lucide-react';

const Cars = ({ clothes, onAddToCart }) => { // HANYA onAddToCart di props
  const [selectedItem, setSelectedItem] = useState(null);
  const [likedItems, setLikedItems] = useState({});
  const [comments, setComments] = useState({});
  const [activeComment, setActiveComment] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [infoPopup, setInfoPopup] = useState(null);

  const handleLike = (id, event) => {
    event.stopPropagation();
    setLikedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleCommentClick = (id, event) => {
    event.stopPropagation();
    setActiveComment(activeComment === id ? null : id);
    setCommentText('');
  };

  const submitComment = (id, event) => {
    event.stopPropagation();
    if (commentText.trim()) {
      setComments(prev => ({
        ...prev,
        [id]: commentText.trim()
      }));
      setCommentText('');
      setActiveComment(null);
    }
  };

  // PERBAIKAN: Function handleAddToCart yang benar
  const handleAddToCart = (item, event) => {
    event?.stopPropagation();
    onAddToCart(item); // Panggil function dari props
  };

  const handleInfoClick = (item, event) => {
    event.stopPropagation();
    setInfoPopup(item);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    },
    tap: {
      scale: 0.98
    }
  };

  const commentVariants = {
    hidden: { 
      opacity: 0, 
      height: 0,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      height: 'auto',
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    },
    exit: {
      opacity: 0,
      height: 0,
      scale: 0.9,
      transition: {
        duration: 0.2
      }
    }
  };

  const popupVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.8,
      y: 20
    },
    visible: { 
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: -20,
      transition: {
        duration: 0.3
      }
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={14}
        className={index < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}
      />
    ));
  };

  const getProductInfo = (item) => {
    const info = {
      features: [
        { icon: <CheckCircle size={16} />, text: "Premium Quality Material" },
        { icon: <Truck size={16} />, text: "Free Shipping Available" },
        { icon: <Shield size={16} />, text: "1 Year Warranty" },
        { icon: <Zap size={16} />, text: "Easy Returns" }
      ],
      stats: [
        { icon: <Users size={16} />, text: `${Math.floor(Math.random() * 500) + 100}+ Happy Customers` },
        { icon: <TrendingUp size={16} />, text: `${Math.floor(Math.random() * 50) + 10} Sold This Week` },
        { icon: <Eye size={16} />, text: `${Math.floor(Math.random() * 1000) + 500}+ Views` }
      ],
      careInstructions: [
        "Machine wash cold",
        "Tumble dry low",
        "Iron low heat",
        "Do not bleach"
      ]
    };
    
    return info;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="text-center mb-12"
      >
        <motion.h1 
          className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4"
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          ✨ Fashion Collection
        </motion.h1>
        <motion.p 
          className="text-xl text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Discover premium fashion pieces crafted with passion and attention to detail
        </motion.p>
      </motion.div>

      {/* Product Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        {clothes.map((item) => (
          <motion.div
            key={item.id}
            variants={cardVariants}
            whileHover="hover"
            whileTap="tap"
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 cursor-pointer group relative"
          >
            {/* Background Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Image Container */}
            <div className="relative overflow-hidden h-80">
              <motion.img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedItem(item)}
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Top Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <motion.span 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1"
                  whileHover={{ scale: 1.05 }}
                >
                  <Tag size={12} />
                  {item.category}
                </motion.span>
                
                {item.stock < 5 && (
                  <motion.span 
                    className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Almost Gone!
                  </motion.span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                {/* Like Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => handleLike(item.id, e)}
                  className={`p-3 rounded-2xl shadow-2xl backdrop-blur-sm ${
                    likedItems[item.id] 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white/90 text-gray-600 hover:bg-white'
                  } transition-all duration-300`}
                >
                  <Heart 
                    size={20} 
                    fill={likedItems[item.id] ? "currentColor" : "none"}
                    className={likedItems[item.id] ? "animate-pulse" : ""}
                  />
                </motion.button>

                {/* Info Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => handleInfoClick(item, e)}
                  className="p-3 rounded-2xl shadow-2xl backdrop-blur-sm bg-blue-500 text-white hover:bg-blue-600 transition-all duration-300"
                >
                  <Info size={20} />
                </motion.button>
              </div>

              {/* Quick Actions Bar - HANYA ADD TO CART */}
              <motion.div 
                className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
              >
                <div className="flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => handleAddToCart(item, e)}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl shadow-lg font-semibold flex items-center gap-2"
                  >
                    <ShoppingCart size={18} />
                    <span>Add to Cart</span>
                  </motion.button>
                </div>
              </motion.div>
            </div>

            {/* Content - Nama Barang, Harga, dll */}
            <div className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-800 line-clamp-1 flex-1">
                  {item.name}
                </h3>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center gap-1 text-orange-500 bg-orange-50 px-2 py-1 rounded-full"
                >
                  <Star size={12} fill="currentColor" />
                  <span className="text-xs font-bold">{item.rating}</span>
                </motion.div>
              </div>
              
              <p className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3">
                {formatPrice(item.price)}
              </p>

              {/* Features */}
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <div 
                    className="w-3 h-3 rounded-full border border-gray-300 shadow-inner"
                    style={{ backgroundColor: item.color.toLowerCase() }}
                  />
                  <span>{item.color}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Package size={14} />
                  <span>{item.stock} left</span>
                </div>
              </div>

              {/* COMMENT SECTION - DI BAWAH NAMA BARANG */}
              <AnimatePresence>
                {/* Input Comment */}
                {activeComment === item.id && (
                  <motion.div
                    variants={commentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="mb-4"
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Type your comment..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                        onKeyPress={(e) => e.key === 'Enter' && submitComment(item.id, e)}
                      />
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => submitComment(item.id, e)}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-xl flex items-center gap-1"
                      >
                        <Send size={16} />
                      </motion.button>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveComment(null);
                      }}
                      className="w-full mt-2 text-xs text-gray-500 hover:text-gray-700 flex items-center justify-center gap-1"
                    >
                      <X size={12} />
                      Cancel
                    </motion.button>
                  </motion.div>
                )}

                {/* Display Comment */}
                {comments[item.id] && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-3 border border-purple-100 mb-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm text-purple-700 font-medium">
                          {comments[item.id]}
                        </p>
                        <p className="text-xs text-purple-400 mt-1">
                          Your review
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setComments(prev => {
                            const newComments = { ...prev };
                            delete newComments[item.id];
                            return newComments;
                          });
                        }}
                        className="text-purple-400 hover:text-purple-600 p-1"
                      >
                        <X size={14} />
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Comment Button (jika belum ada komentar) */}
              {!comments[item.id] && activeComment !== item.id && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => handleCommentClick(item.id, e)}
                  className="w-full py-2 text-sm text-purple-600 hover:text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                >
                  <MessageCircle size={16} />
                  Add Comment
                </motion.button>
              )}

              {/* Edit Comment Button (jika sudah ada komentar) */}
              {comments[item.id] && activeComment !== item.id && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => handleCommentClick(item.id, e)}
                  className="w-full py-2 text-sm text-gray-600 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 font-medium"
                >
                  <MessageCircle size={16} />
                  Edit Comment
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* INFO POPUP */}
      <AnimatePresence>
        {infoPopup && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setInfoPopup(null)}
            />
            
            <motion.div
              variants={popupVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-4 md:inset-20 z-50 flex items-center justify-center"
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
                <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/20 rounded-xl">
                        <Info size={24} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">Product Information</h2>
                        <p className="text-blue-100">Detailed specifications & features</p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setInfoPopup(null)}
                      className="p-2 bg-white/20 rounded-xl hover:bg-white/30 transition-colors"
                    >
                      <X size={24} />
                    </motion.button>
                  </div>
                </div>

                <div className="p-6 overflow-y-auto max-h-96">
                  {/* Product Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <img
                      src={infoPopup.image}
                      alt={infoPopup.name}
                      className="w-20 h-20 object-cover rounded-2xl shadow-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-1">
                        {infoPopup.name}
                      </h3>
                      <p className="text-2xl font-bold text-green-600 mb-2">
                        {formatPrice(infoPopup.price)}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          {renderStars(infoPopup.rating)}
                          <span className="ml-2 font-semibold">{infoPopup.rating}/5</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Package size={16} />
                          <span>{infoPopup.stock} in stock</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Basic Information */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-2xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Tag size={16} className="text-blue-500" />
                        <span className="font-semibold text-gray-700">Category</span>
                      </div>
                      <p className="text-gray-600">{infoPopup.category}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl">
                      <div className="flex items-center gap-2 mb-2">
                        <div 
                          className="w-4 h-4 rounded-full border border-gray-300"
                          style={{ backgroundColor: infoPopup.color.toLowerCase() }}
                        />
                        <span className="font-semibold text-gray-700">Color</span>
                      </div>
                      <p className="text-gray-600">{infoPopup.color}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Package size={16} className="text-green-500" />
                        <span className="font-semibold text-gray-700">Size</span>
                      </div>
                      <p className="text-gray-600">{infoPopup.size}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield size={16} className="text-purple-500" />
                        <span className="font-semibold text-gray-700">Material</span>
                      </div>
                      <p className="text-gray-600">{infoPopup.material}</p>
                    </div>
                  </div>

                  {/* Product Features */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Zap size={20} className="text-yellow-500" />
                      Key Features
                    </h4>
                    <div className="grid gap-2">
                      {getProductInfo(infoPopup).features.map((feature, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl"
                        >
                          <div className="text-blue-500">
                            {feature.icon}
                          </div>
                          <span className="text-gray-700">{feature.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Product Stats */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <TrendingUp size={20} className="text-green-500" />
                      Product Stats
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {getProductInfo(infoPopup).stats.map((stat, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-gradient-to-br from-green-50 to-blue-50 p-4 rounded-2xl text-center"
                        >
                          <div className="text-green-500 mb-2 flex justify-center">
                            {stat.icon}
                          </div>
                          <p className="text-sm text-gray-700 font-medium">{stat.text}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Care Instructions */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Award size={20} className="text-orange-500" />
                      Care Instructions
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {getProductInfo(infoPopup).careInstructions.map((instruction, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-2 p-2 bg-orange-50 rounded-lg"
                        >
                          <CheckCircle size={14} className="text-orange-500" />
                          <span className="text-sm text-gray-700">{instruction}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Info size={20} className="text-purple-500" />
                      Description
                    </h4>
                    <p className="text-gray-600 leading-relaxed bg-purple-50 p-4 rounded-2xl">
                      {infoPopup.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-200">
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setInfoPopup(null)}
                      className="flex-1 py-3 bg-white text-gray-700 border border-gray-300 rounded-2xl font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Close
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => handleAddToCart(infoPopup, e)}
                      className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={20} />
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Modal Detail Produk */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setSelectedItem(null)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="fixed inset-4 md:inset-20 z-50 flex items-center justify-center"
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
                <div className="relative">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-96 object-cover"
                  />
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl p-3 shadow-2xl hover:bg-white transition-colors"
                  >
                    <X size={24} />
                  </motion.button>

                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-2xl text-sm font-semibold shadow-lg flex items-center gap-2">
                      <Tag size={16} />
                      {selectedItem.category}
                    </span>
                    {selectedItem.rating >= 4.8 && (
                      <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                        <Sparkles size={12} />
                        Best Seller
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-8 overflow-y-auto max-h-96">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        {selectedItem.name}
                      </h2>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          {renderStars(selectedItem.rating)}
                          <span className="ml-2 font-semibold">{selectedItem.rating}/5</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Package size={16} />
                          <span>{selectedItem.stock} in stock</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      {formatPrice(selectedItem.price)}
                    </p>
                  </div>

                  {/* Product Details Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <motion.div 
                      className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-2xl text-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <div 
                          className="w-4 h-4 rounded-full border border-white"
                          style={{ backgroundColor: selectedItem.color.toLowerCase() }}
                        />
                      </div>
                      <p className="text-xs text-gray-600">Color</p>
                      <p className="font-semibold text-gray-800">{selectedItem.color}</p>
                    </motion.div>

                    <motion.div 
                      className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-2xl text-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Package size={16} className="text-white" />
                      </div>
                      <p className="text-xs text-gray-600">Size</p>
                      <p className="font-semibold text-gray-800">{selectedItem.size}</p>
                    </motion.div>

                    <motion.div 
                      className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-2xl text-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Shield size={16} className="text-white" />
                      </div>
                      <p className="text-xs text-gray-600">Material</p>
                      <p className="font-semibold text-gray-800">{selectedItem.material}</p>
                    </motion.div>

                    <motion.div 
                      className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-2xl text-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Clock size={16} className="text-white" />
                      </div>
                      <p className="text-xs text-gray-600">Delivery</p>
                      <p className="font-semibold text-gray-800">2-3 days</p>
                    </motion.div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Info size={20} className="text-purple-500" />
                      Product Description
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {selectedItem.description}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => handleAddToCart(selectedItem, e)}
                      className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-2xl hover:shadow-3xl transition-all duration-300"
                    >
                      <ShoppingCart size={24} />
                      Add to Cart - {formatPrice(selectedItem.price)}
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => handleLike(selectedItem.id, e)}
                      className={`px-6 py-4 rounded-2xl font-semibold flex items-center gap-2 border-2 ${
                        likedItems[selectedItem.id]
                          ? 'bg-red-500 text-white border-red-500'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-red-500'
                      } transition-all duration-300`}
                    >
                      <Heart 
                        size={24} 
                        fill={likedItems[selectedItem.id] ? "currentColor" : "none"}
                      />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cars;