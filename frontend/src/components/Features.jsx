import { motion } from 'framer-motion';
import { FaHeart, FaStar, FaMoon, FaSun, FaCloud, FaMusic } from 'react-icons/fa';
import { BsEmojiSmile, BsFlower1 } from 'react-icons/bs';

const features = [
  {
    icon: <FaHeart className="text-2xl" />,
    title: 'Made with Love',
    description: 'Every detail is crafted with care to make your experience delightful.',
    color: 'from-pink-400 to-rose-400',
    bgColor: 'bg-pink-100',
  },
  {
    icon: <BsEmojiSmile className="text-2xl" />,
    title: 'Feel Good Vibes',
    description: 'Designed to bring a smile to your face every time you visit.',
    color: 'from-yellow-400 to-orange-400',
    bgColor: 'bg-yellow-100',
  },
  {
    icon: <FaStar className="text-2xl" />,
    title: 'Sparkling Magic',
    description: 'Little animations and surprises that make everything feel special.',
    color: 'from-purple-400 to-indigo-400',
    bgColor: 'bg-purple-100',
  },
  {
    icon: <FaMoon className="text-2xl" />,
    title: 'Cozy Nights',
    description: "Perfect for those late-night browsing sessions when you need comfort.",
    color: 'from-indigo-400 to-blue-400',
    bgColor: 'bg-indigo-100',
  },
  {
    icon: <BsFlower1 className="text-2xl" />,
    title: 'Fresh & Clean',
    description: 'A minimal aesthetic that lets the important things shine through.',
    color: 'from-green-400 to-teal-400',
    bgColor: 'bg-green-100',
  },
  {
    icon: <FaMusic className="text-2xl" />,
    title: 'Smooth Rhythm',
    description: 'Buttery smooth animations that flow like your favorite song.',
    color: 'from-cyan-400 to-blue-400',
    bgColor: 'bg-cyan-100',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const Features = () => {
  return (
    <section
      id="features"
      className="relative py-24 bg-linear-to-b from-blue-50 via-purple-50 to-pink-50 overflow-hidden"
    >
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 left-10 text-4xl"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        ✨
      </motion.div>
      <motion.div
        className="absolute top-40 right-20 text-3xl"
        animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      >
        🌟
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-1/4 text-4xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
      >
        💫
      </motion.div>

      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block text-5xl mb-4"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💖
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Why You'll Love It
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We've put so much care into every little detail to make this the coziest place on the internet.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group"
            >
              <motion.div
                className="relative h-full p-6 bg-white/70 backdrop-blur-sm rounded-3xl border-2 border-pink-100 hover:border-pink-300 shadow-lg shadow-pink-100/30 transition-all cursor-pointer overflow-hidden"
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Hover Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                {/* Icon */}
                <motion.div
                  className={`relative inline-flex items-center justify-center w-14 h-14 ${feature.bgColor} rounded-2xl mb-4`}
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className={`bg-linear-to-r ${feature.color} bg-clip-text text-transparent`}>
                    {feature.icon}
                  </span>
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                {/* Decorative Corner */}
                <motion.div
                  className="absolute -bottom-10 -right-10 w-24 h-24 bg-linear-to-br from-pink-200 to-purple-200 rounded-full opacity-0 group-hover:opacity-50 transition-opacity"
                  initial={false}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-700 font-semibold rounded-full border-2 border-pink-200 hover:border-pink-400 shadow-lg shadow-pink-100/50"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center gap-2">
              Explore All Features
              <span className="text-xl">🚀</span>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
