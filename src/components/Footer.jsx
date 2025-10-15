import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-gradient-to-r from-gray-900 to-purple-900 text-white py-16 mt-20"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Sparkles size={24} />
              FashionStore
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Your premier destination for exclusive fashion pieces and timeless style.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-lg mb-4">Collections</h4>
            <ul className="space-y-3 text-gray-400">
              {['New Arrivals', 'Best Sellers', 'Summer Collection', 'Winter Edition'].map((item, index) => (
                <motion.li
                  key={item}
                  whileHover={{ x: 5, color: '#ffffff' }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <a href="#" className="transition-colors duration-300">{item}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-3 text-gray-400">
              {['Contact Us', 'Shipping Info', 'Returns & Exchanges', 'Size Guide'].map((item, index) => (
                <motion.li
                  key={item}
                  whileHover={{ x: 5, color: '#ffffff' }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <a href="#" className="transition-colors duration-300">{item}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3 text-gray-400">
              <li>📧 support@fashionstore.com</li>
              <li>📞 +62 812-3456-7890</li>
              <li>📍 Jakarta, Indonesia</li>
              <li>🕒 9AM - 10PM Everyday</li>
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400"
        >
          <p>&copy; 2025 UTS React - FashionStore. Crafted with 💖 and modern animations.</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;