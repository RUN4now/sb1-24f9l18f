import { Mail, Phone, MapPin, Instagram, Facebook, Send } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Contact() {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className={`py-24 bg-gradient-to-br from-stone-50 to-amber-50 dark:from-[#111133] dark:to-[#111133] section-fade contact-fade ${isDark ? 'dark' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Mail className="w-12 h-12 text-amber-900 dark:text-white" strokeWidth={1.5} />
          </div>
          <h2
            className="text-4xl md:text-5xl text-amber-900 dark:text-white mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Let's Connect
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Reach out anytime, we're here to listen, advise, and bring your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3
              className="text-2xl text-amber-900 dark:text-white mb-6"
              style={{ fontFamily: "'DM Serif Text', serif" }}
            >
              Get in Touch
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              Whether you have questions about our process, need guidance on a custom piece, or simply
              want to learn more about our craft, we would love to hear from you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-900 text-white rounded-full flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4
                    className="text-lg text-amber-900 dark:text-white mb-1"
                    style={{ fontFamily: "'DM Serif Text', serif" }}
                  >
                    Visit Our Workshop
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Jepara, Central Java, Indonesia<br />
                    Open Monday-Saturday, 8AM-5PM
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-900 text-white rounded-full flex items-center justify-center">
                  <Phone size={20} />
                </div>
                <div>
                  <h4
                    className="text-lg text-amber-900 dark:text-white mb-1"
                    style={{ fontFamily: "'DM Serif Text', serif" }}
                  >
                    Call Us
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    +62 123 4567 8900<br />
                    Available during business hours
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-900 text-white rounded-full flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <div>
                  <h4
                    className="text-lg text-amber-900 dark:text-white mb-1"
                    style={{ fontFamily: "'DM Serif Text', serif" }}
                  >
                    Email Us
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    info@pgdwoodenhouse.com<br />
                    We respond within 24 hours
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-amber-200 dark:border-[#3a3a3a]">
              <h4
                className="text-lg text-amber-900 dark:text-white mb-4"
                style={{ fontFamily: "'DM Serif Text', serif" }}
              >
                Follow Our Journey
              </h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-amber-900 text-white rounded-full flex items-center justify-center hover:bg-amber-800 transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-amber-900 text-white rounded-full flex items-center justify-center hover:bg-amber-800 transition-colors"
                >
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#2a2a2a] rounded-lg shadow-lg p-8">
            <h3
              className="text-2xl text-amber-900 dark:text-white mb-6"
              style={{ fontFamily: "'DM Serif Text', serif" }}
            >
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-[#3a3a3a] dark:bg-[#1a1a1a] dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-900 focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-[#3a3a3a] dark:bg-[#1a1a1a] dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-900 focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-900 focus:border-transparent transition-all resize-none"
                  placeholder="Tell us about your project or ask any questions..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-900 text-white px-6 py-4 rounded-lg hover:bg-amber-800 transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 dark:text-gray-300">
            &copy; {new Date().getFullYear()} PGD Wooden House. Crafted with dedication in Jepara, Indonesia.
          </p>
        </div>
      </div>
    </section>
  );
}
