import { Gem } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function RareFinds() {
  const { isDark } = useTheme();
  const gallery = [
    {
      title: 'The Raw Form',
      description: 'Selecting timber with character, where each grain tells a story waiting to unfold',
      gradient: 'linear-gradient(135deg, #8b7355 0%, #5a4a3a 100%)',
    },
    {
      title: 'Hands at Work',
      description: 'Traditional chisels meet skilled hands, revealing beauty hidden within the wood',
      gradient: 'linear-gradient(135deg, #a08968 0%, #6d5d4b 100%)',
    },
    {
      title: 'Curves & Details',
      description: 'Patience transforms rough cuts into flowing forms, each curve intentional and pure',
      gradient: 'linear-gradient(135deg, #b8956a 0%, #8b6f47 100%)',
    },
    {
      title: 'The Grain Speaks',
      description: 'Nature\'s fingerprint emerges through careful sanding, unique and unrepeatable',
      gradient: 'linear-gradient(135deg, #c9a876 0%, #9d7a4f 100%)',
    },
    {
      title: 'Assembly with Soul',
      description: 'Every joint fitted by hand, ensuring strength that withstands generations',
      gradient: 'linear-gradient(135deg, #d4a574 0%, #aa8f65 100%)',
    },
    {
      title: 'The Final Touch',
      description: 'Natural oils and finishes enhance, protect, and celebrate the wood\'s true essence',
      gradient: 'linear-gradient(135deg, #dbb485 0%, #b8956a 100%)',
    },
  ];

  return (
    <section id="rare-finds" className={`py-24 bg-gradient-to-br from-amber-900 via-stone-900 to-amber-900 text-white section-fade rarefind-fade ${isDark ? 'dark' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Gem className="w-12 h-12 text-white" strokeWidth={1.5} />
          </div>
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: "'DM Serif Text', serif" }}
          >
            From Hands to Art
          </h2>
          <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
            Where nature's raw beauty meets our hands' devotion, every grain shaped, every curve crafted,
            revealing the art and soul behind every PGD masterpiece.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gallery.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <div
                className="h-80 relative"
                style={{ background: item.gradient }}
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300"></div>
                <div className="absolute inset-0 flex items-end p-6">
                  <div className="transform transition-all duration-500 group-hover:translate-y-0 translate-y-2">
                    <h3
                      className="text-2xl mb-2 text-white"
                      style={{ fontFamily: "'DM Serif Text', serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-amber-100 leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto">
          <div className="border-t border-amber-700 pt-12">
            <p className="text-xl text-amber-100 leading-relaxed mb-6">
              Each piece carries thousands of careful movements, countless decisions, and the dedication
              of artisans who pour their heart into transforming wood into treasured heirlooms.
            </p>
            <p
              className="text-2xl text-white"
              style={{ fontFamily: "'DM Serif Text', serif" }}
            >
              This is not just furniture. This is art with purpose.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
