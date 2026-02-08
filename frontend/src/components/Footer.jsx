import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 bg-linear-to-r from-pink-100 via-purple-100 to-indigo-100 overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-pink-400 via-purple-400 to-indigo-400" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center">
          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-2 text-2xl font-bold mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌸
            </motion.span>
            <span className="bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Cozy
            </span>
          </motion.a>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {['Home', 'Features', 'About', 'Contact'].map((link) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-gray-600 hover:text-pink-500 font-medium transition-colors"
                whileHover={{ y: -2 }}
              >
                {link}
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-24 h-0.5 bg-linear-to-r from-pink-300 via-purple-300 to-indigo-300 rounded-full mb-6" />

          {/* Copyright */}
          <motion.p
            className="text-gray-600 text-center flex items-center gap-2 flex-wrap justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Made with
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <FaHeart className="text-pink-500" />
            </motion.span>
            and lots of ✨ by
            <span className="font-semibold text-pink-600">Cozy Team</span>
            <span className="text-gray-400">• {currentYear}</span>
          </motion.p>

          {/* Fun message */}
          <motion.p
            className="mt-4 text-sm text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Thanks for visiting! Have a wonderful day 💕
          </motion.p>
        </div>
      </div>

      {/* Floating emojis */}
      <motion.span
        className="absolute bottom-4 left-10 text-2xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        🌷
      </motion.span>
      <motion.span
        className="absolute bottom-8 right-10 text-2xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
      >
        🦋
      </motion.span>
    </footer>
  );
};

export default Footer;
