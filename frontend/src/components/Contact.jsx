import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaHeart, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';
import { BsStars } from 'react-icons/bs';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const socialLinks = [
    { icon: <FaTwitter />, href: '#', color: 'hover:text-blue-400', label: 'Twitter' },
    { icon: <FaInstagram />, href: '#', color: 'hover:text-pink-500', label: 'Instagram' },
    { icon: <FaGithub />, href: '#', color: 'hover:text-gray-800', label: 'GitHub' },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 bg-linear-to-b from-purple-50 via-pink-50 to-white overflow-hidden"
    >
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 left-10 text-4xl"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
      >
        💌
      </motion.div>
      <motion.div
        className="absolute top-40 right-10 text-3xl"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        ✨
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-1/4 text-4xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        💕
      </motion.div>

      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="inline-block text-5xl mb-4"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💬
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Let's Chat!
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We'd love to hear from you! Send us a message and we'll get back to you with lots of good vibes 💕
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="h-full flex flex-col items-center justify-center p-12 bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-pink-200 shadow-xl"
                >
                  <motion.span
                    className="text-7xl mb-4"
                    animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    💖
                  </motion.span>
                  <h3 className="text-2xl font-bold text-pink-600 mb-2">Message Sent!</h3>
                  <p className="text-gray-600 text-center">Thank you for reaching out! We'll get back to you soon ✨</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="p-8 bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-pink-100 shadow-xl shadow-pink-100/30"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Name Input */}
                  <motion.div
                    className="mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-gray-700 font-medium mb-2">
                      Your Name 🌸
                    </label>
                    <motion.div
                      animate={{ scale: focusedField === 'name' ? 1.02 : 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="What should we call you?"
                        className="w-full px-5 py-4 rounded-2xl bg-white border-2 border-pink-100 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 text-gray-700 placeholder-gray-400 transition-all"
                        required
                      />
                    </motion.div>
                  </motion.div>

                  {/* Email Input */}
                  <motion.div
                    className="mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-gray-700 font-medium mb-2">
                      Your Email 💌
                    </label>
                    <motion.div
                      animate={{ scale: focusedField === 'email' ? 1.02 : 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Where can we reach you?"
                        className="w-full px-5 py-4 rounded-2xl bg-white border-2 border-pink-100 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 text-gray-700 placeholder-gray-400 transition-all"
                        required
                      />
                    </motion.div>
                  </motion.div>

                  {/* Message Input */}
                  <motion.div
                    className="mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-gray-700 font-medium mb-2">
                      Your Message ✨
                    </label>
                    <motion.div
                      animate={{ scale: focusedField === 'message' ? 1.02 : 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Tell us what's on your mind..."
                        rows={4}
                        className="w-full px-5 py-4 rounded-2xl bg-white border-2 border-pink-100 focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 text-gray-700 placeholder-gray-400 transition-all resize-none"
                        required
                      />
                    </motion.div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    className="w-full py-4 bg-linear-to-r from-pink-400 via-purple-400 to-indigo-400 text-white font-semibold rounded-2xl shadow-lg shadow-pink-300/50 overflow-hidden relative group"
                    whileHover={{ scale: 1.02, boxShadow: '0 15px 30px rgba(236, 72, 153, 0.4)' }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <FaPaperPlane />
                      Send Love
                      <BsStars />
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400"
                      initial={{ x: '100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              {[
                { emoji: '📧', title: 'Email Us', value: 'hello@cozy.app', desc: "We'll reply within 24 hours!" },
                { emoji: '💬', title: 'Live Chat', value: 'Available 9am-5pm', desc: 'Chat with our friendly team' },
                { emoji: '📍', title: 'Location', value: 'Internet, Everywhere', desc: 'We work from cozy spaces' },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  className="p-5 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-pink-100 shadow-lg shadow-pink-100/20 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -3, scale: 1.02 }}
                >
                  <div className="flex items-start gap-4">
                    <motion.span
                      className="text-3xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    >
                      {item.emoji}
                    </motion.span>
                    <div>
                      <h4 className="font-bold text-gray-800 group-hover:text-pink-600 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-pink-600 font-medium">{item.value}</p>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <p className="text-gray-600 mb-4 font-medium">Or find us on social media 💕</p>
              <div className="flex justify-center gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className={`p-4 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-pink-100 text-gray-500 ${social.color} shadow-lg shadow-pink-100/20 transition-colors`}
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    aria-label={social.label}
                  >
                    <span className="text-xl">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
