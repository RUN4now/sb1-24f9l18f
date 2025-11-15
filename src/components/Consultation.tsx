import { Calendar, MessageSquare, Ruler, Sparkles, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Consultation() {
  const { isDark } = useTheme();
  const steps = [
    {
      icon: MessageSquare,
      title: 'Share Your Vision',
      description: 'Tell us about your space, style preferences, and functional needs. Every great piece begins with understanding your story.',
    },
    {
      icon: Ruler,
      title: 'Design & Dimensions',
      description: 'We help refine your ideas into detailed designs, ensuring perfect fit and function for your space.',
    },
    {
      icon: Sparkles,
      title: 'Material Selection',
      description: 'Choose from our premium woods and finishes. We guide you through options that match your vision and budget.',
    },
    {
      icon: Calendar,
      title: 'Crafting Timeline',
      description: 'Receive a clear timeline and regular updates as your furniture comes to life in our workshop.',
    },
  ];

  return (
    <section id="consultation" className={`py-24 bg-white dark:bg-[#111133] section-fade consultation-fade ${isDark ? 'dark' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <MessageCircle className="w-12 h-12 text-amber-900 dark:text-white" strokeWidth={1.5} />
          </div>
          <h2
            className="text-4xl md:text-5xl text-amber-900 dark:text-white mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Guidance You Can Trust
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Personalized support to help you choose the right piece with confidence and clarity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-50 dark:from-[#2a2a2a] dark:to-[#2a2a2a] rounded-full mb-6 shadow-md">
                  <step.icon className="w-10 h-10 text-amber-900 dark:text-white" strokeWidth={1.5} />
                </div>
                <div className="absolute top-10 left-1/2 w-full h-0.5 bg-amber-200 -z-10 hidden lg:block last:hidden"></div>
                <h3
                  className="text-xl text-amber-900 dark:text-white mb-3"
                  style={{ fontFamily: "'DM Serif Text', serif" }}
                >
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-gradient-to-br from-amber-50 to-stone-50 dark:from-[#2a2a2a] dark:to-[#2a2a2a] rounded-lg p-8 md:p-12 text-center shadow-lg">
          <h3
            className="text-2xl md:text-3xl text-amber-900 dark:text-white mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Ready to Begin?
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
            Schedule a complimentary consultation with our craftsmen. Whether you have a clear vision or
            need guidance exploring possibilities, we are here to listen and advise.
          </p>
          <button className="bg-amber-900 text-white px-8 py-4 rounded-lg hover:bg-amber-800 transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-0.5">
            Schedule Your Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
