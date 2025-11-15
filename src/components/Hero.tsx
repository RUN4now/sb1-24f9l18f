import { useTheme } from '../context/ThemeContext';

export default function Hero() {
  const { isDark } = useTheme();

  return (
    <section
      id="hero"
      className={`relative h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-stone-100 to-amber-50 dark:from-[#111133] dark:via-[#111133] dark:to-[#111133] section-fade hero-fade ${isDark ? 'dark' : ''}`}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5MjQxMDAiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzMiAyIDIgNGMwIDItMiA0LTIgNHMtMi0yLTItNHptMC0zMGMwLTIgMi00IDItNHMyIDIgMiA0YzAgMi0yIDQtMiA0cy0yLTItMi00em0zMCAzMGMwLTIgMi00IDItNHMyIDIgMiA0YzAgMi0yIDQtMiA0cy0yLTItMi00em0tMzAgMGMwLTIgMi00IDItNHMyIDIgMiA0YzAgMi0yIDQtMiA0cy0yLTItMi00eiIvPjwvZz48L2c+PC9zdmc+')] animate-[slide_20s_linear_infinite]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="mb-12">
          <div className="w-24 h-1 bg-amber-900 dark:bg-amber-600 mx-auto mb-8"></div>
        </div>

        <p
          className="text-xl md:text-2xl lg:text-3xl text-gray-800 dark:text-white leading-relaxed max-w-3xl mx-auto"
          style={{ fontFamily: "'Radley', serif" }}
        >
          Crafting timeless furniture in Jepara since decades. Every piece tells a story of human touch and devotion
        </p>

        <div className="mt-12">
          <div className="w-24 h-1 bg-amber-900 dark:bg-amber-600 mx-auto"></div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-amber-900 dark:border-amber-600 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-amber-900 dark:bg-amber-600 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
