import { Heart, Users, Award, TreePine, Info } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function About() {
  const { isDark } = useTheme();
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Every cut, every joint, every finish is a testament to our devotion to the craft',
    },
    {
      icon: Users,
      title: 'Tradition',
      description: 'Generations of woodworking knowledge passed down, honored, and evolved',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Only the finest materials meet our hands, treated with respect and precision',
    },
    {
      icon: TreePine,
      title: 'Sustainability',
      description: 'We source responsibly, ensuring forests thrive for generations to come',
    },
  ];

  return (
    <section id="about" className={`py-24 bg-white dark:bg-[#111133] section-fade about-fade ${isDark ? 'dark' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Info className="w-12 h-12 text-amber-900 dark:text-white" strokeWidth={1.5} />
          </div>
          <h2
            className="text-4xl md:text-5xl text-amber-900 dark:text-white mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            Who We Are
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Guided by honesty and tradition, we create furniture that honors both craft and home.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              In the heart of Jepara, where the scent of fresh-cut wood fills the air and the sound of
              handtools echoes through workshops, PGD Wooden House has been creating furniture that
              transcends mere function for decades.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              We are artisans, storytellers, and guardians of a craft that refuses to be rushed.
              Each piece we create carries the warmth of human hands, the wisdom of traditional
              techniques, and the promise of lasting beauty.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Our workshop is more than a place of production. It is a sanctuary where time slows,
              where wood reveals its character, and where patience yields perfection.
            </p>
          </div>
          <div
            className="h-96 rounded-lg shadow-xl"
            style={{ background: 'linear-gradient(135deg, #d4a574 0%, #8b6f47 100%)' }}
          >
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-white p-8">
                <p
                  className="text-6xl mb-4"
                  style={{ fontFamily: "'DM Serif Text', serif" }}
                >
                  40+
                </p>
                <p className="text-xl">Years of Craftsmanship</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg bg-gradient-to-br from-amber-50 to-stone-50 dark:from-[#2a2a2a] dark:to-[#2a2a2a] hover:shadow-lg transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-900 text-white rounded-full mb-4">
                <value.icon size={28} strokeWidth={1.5} />
              </div>
              <h3
                className="text-xl text-amber-900 dark:text-white mb-3"
                style={{ fontFamily: "'DM Serif Text', serif" }}
              >
                {value.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
