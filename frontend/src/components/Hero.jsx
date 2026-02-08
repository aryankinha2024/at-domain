import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaMagic } from 'react-icons/fa';
import { BsStars } from 'react-icons/bs';

// Floating blob component for background
const FloatingBlob = ({ className, delay = 0 }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl opacity-60 ${className}`}
    animate={{
      x: [0, 30, -20, 0],
      y: [0, -40, 20, 0],
      scale: [1, 1.1, 0.9, 1],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      delay,
      ease: 'easeInOut',
    }}
  />
);

// Floating sparkle component
const Sparkle = ({ style, delay = 0 }) => (
  <motion.div
    className="absolute text-yellow-300"
    style={style}
    animate={{
      scale: [0, 1, 0],
      opacity: [0, 1, 0],
      rotate: [0, 180],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      delay,
    }}
  >
    ✨
  </motion.div>
);

const moods = [
  { emoji: '😊', label: 'Happy', color: 'from-yellow-300 to-orange-300' },
  { emoji: '😴', label: 'Sleepy', color: 'from-indigo-300 to-purple-300' },
  { emoji: '🥰', label: 'Loved', color: 'from-pink-300 to-rose-300' },
  { emoji: '🌟', label: 'Excited', color: 'from-amber-300 to-yellow-300' },
  { emoji: '😌', label: 'Calm', color: 'from-teal-300 to-cyan-300' },
];

const greetings = [
  "How's your day going? 💕",
  "Hope you're doing great! ✨",
  "Sending you good vibes! 🌸",
  "You're doing amazing! 💪",
  "Welcome back, sunshine! ☀️",
];

const Hero = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [greeting, setGreeting] = useState(greetings[0]);
  const [userName, setUserName] = useState('');
  const [showSparkles, setShowSparkles] = useState(false);

  // Generate sparkle positions (memoized to avoid recalculating on each render)
  const sparkles = useMemo(() => 
    Array.from({ length: 6 }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 2,
    })), []
  );

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setShowSparkles(true);
    setTimeout(() => setShowSparkles(false), 1000);
  };

  const changeGreeting = () => {
    const currentIndex = greetings.indexOf(greeting);
    const nextIndex = (currentIndex + 1) % greetings.length;
    setGreeting(greetings[nextIndex]);
    setShowSparkles(true);
    setTimeout(() => setShowSparkles(false), 1000);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-pink-50 via-purple-50 to-blue-50 pt-24 pb-12"
    >
      {/* Animated Background Blobs */}
      <FloatingBlob className="w-96 h-96 bg-pink-200 -top-20 -left-20" delay={0} />
      <FloatingBlob className="w-80 h-80 bg-purple-200 top-1/3 -right-10" delay={2} />
      {/* Sparkles */}
      {showSparkles &&
        sparkles.map((sparkle, i) => <Sparkle key={i} style={{ top: sparkle.top, left: sparkle.left }} delay={sparkle.delay} />)}
      {/* Sparkles */}
      {showSparkles &&
        sparkles.map((style, i) => <Sparkle key={i} style={style} />)}

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.span
            className="inline-block text-6xl md:text-7xl mb-4"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🌸
          </motion.span>
          
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              {greeting}
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Welcome to your cozy corner of the internet ✨
            <br />
            A place where good vibes and warm feelings live.
          </motion.p>
        </motion.div>

        {/* Interactive Name Input */}
        <motion.div
          className="max-w-md mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="relative">
            <input
              type="text"
              placeholder="What's your name? 💭"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-6 py-4 rounded-full bg-white/80 backdrop-blur-sm border-2 border-pink-200 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 text-gray-700 placeholder-gray-400 text-center text-lg shadow-lg shadow-pink-100/50 transition-all"
            />
            {userName && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-lg text-purple-600 font-medium"
              >
                Nice to meet you, {userName}! 💕
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Mood Selector */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-gray-600 mb-4 font-medium">How are you feeling today?</p>
          <div className="flex flex-wrap justify-center gap-3">
            {moods.map((mood, index) => (
              <motion.button
                key={mood.label}
                onClick={() => handleMoodSelect(mood)}
                className={`relative px-5 py-3 rounded-2xl bg-white/80 backdrop-blur-sm border-2 transition-all shadow-lg ${
                  selectedMood?.label === mood.label
                    ? 'border-pink-400 shadow-pink-200/50'
                    : 'border-pink-100 hover:border-pink-300 shadow-pink-100/30'
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl">{mood.emoji}</span>
                <span className="ml-2 text-gray-600 font-medium">{mood.label}</span>
                {selectedMood?.label === mood.label && (
                  <motion.div
                    layoutId="moodIndicator"
                    className="absolute -top-1 -right-1 w-4 h-4 bg-pink-400 rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <span className="absolute inset-0 flex items-center justify-center text-white text-xs">
                      ✓
                    </span>
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>
          {selectedMood && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-lg"
            >
              <span
                className={`font-semibold bg-linear-to-r ${selectedMood.color} bg-clip-text text-transparent`}
              >
                {selectedMood.emoji} Feeling {selectedMood.label.toLowerCase()}? That's totally valid!
              </span>
            </motion.p>
          )}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            onClick={changeGreeting}
            className="group relative px-8 py-4 bg-linear-to-r from-pink-400 via-purple-400 to-indigo-400 text-white font-semibold rounded-full shadow-xl shadow-pink-300/50 overflow-hidden"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center gap-2">
              <BsStars className="text-lg" />
              Send Good Vibes
              <FaMagic className="text-sm" />
            </span>
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.button
            className="group px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-700 font-semibold rounded-full border-2 border-pink-200 hover:border-pink-400 shadow-lg shadow-pink-100/50 transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="flex items-center gap-2">
              Learn More
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.5, y: { duration: 2, repeat: Infinity } }}
        >
          <div className="flex flex-col items-center text-gray-400">
            <span className="text-sm mb-2">Scroll down</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ↓
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
