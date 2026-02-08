import { motion } from 'framer-motion';
import { FaHeart, FaLeaf, FaPalette } from 'react-icons/fa';

const stats = [
  { number: '100%', label: 'Good Vibes', emoji: '✨' },
  { number: '∞', label: 'Love', emoji: '💕' },
  { number: '24/7', label: 'Cozy', emoji: '🏠' },
  { number: '0', label: 'Bad Days', emoji: '🌈' },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative py-24 bg-linear-to-b from-pink-50 via-white to-purple-50 overflow-hidden"
    >
      {/* Floating Decorations */}
      <motion.div
        className="absolute top-10 right-10 text-5xl"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        🌸
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-10 text-4xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        🦋
      </motion.div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              className="inline-block text-5xl mb-4"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🌷
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                About Our
              </span>
              <br />
              <span className="text-gray-800">Cozy Space</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We believe the internet should be a warm, welcoming place. That's why we created this little corner 
              where you can relax, feel good, and find your daily dose of happiness. 🌈
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Every color, every animation, and every interaction is designed with one goal: 
              <span className="text-pink-500 font-semibold"> to make you smile.</span> 💕
            </p>

            {/* Values */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: <FaHeart />, text: 'Made with Love', color: 'pink' },
                { icon: <FaLeaf />, text: 'Always Fresh', color: 'green' },
                { icon: <FaPalette />, text: 'Beautifully Crafted', color: 'purple' },
              ].map((item, index) => (
                <motion.div
                  key={item.text}
                  className={`flex items-center gap-2 px-4 py-2 bg-${item.color}-100 text-${item.color}-600 rounded-full`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {item.icon}
                  <span className="font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Stats Cards */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="relative p-6 bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-pink-100 shadow-lg shadow-pink-100/30 text-center overflow-hidden group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.03 }}
              >
                {/* Background Emoji */}
                <motion.span
                  className="absolute -top-4 -right-4 text-6xl opacity-20 group-hover:opacity-40 transition-opacity"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                >
                  {stat.emoji}
                </motion.span>

                <motion.span
                  className="block text-4xl mb-2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                >
                  {stat.emoji}
                </motion.span>
                <motion.span
                  className="block text-3xl font-bold bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', delay: 0.5 + index * 0.1 }}
                >
                  {stat.number}
                </motion.span>
                <span className="text-gray-600 font-medium">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Testimonial / Quote */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.div
            className="max-w-3xl mx-auto p-8 bg-linear-to-r from-pink-100 via-purple-100 to-indigo-100 rounded-3xl border-2 border-pink-200 shadow-xl"
            whileHover={{ scale: 1.02 }}
          >
            <motion.span
              className="block text-5xl mb-4"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💬
            </motion.span>
            <p className="text-xl md:text-2xl text-gray-700 italic font-medium mb-4">
              "The best websites are the ones that make you feel something. 
              We want you to feel happy, cozy, and at home."
            </p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl">🌸</span>
              <span className="text-pink-600 font-semibold">The Cozy Team</span>
              <span className="text-2xl">🌸</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
