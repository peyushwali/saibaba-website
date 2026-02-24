import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  link?: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1544965850-6f8a66788f9b?q=80&w=2000&auto=format&fit=crop",
    title: "Thursday Maha Aarti",
    subtitle: "Join us every Thursday at 6:30 PM for a divine experience of devotion and peace.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2000&auto=format&fit=crop",
    title: "Spring Seva Festival",
    subtitle: "A celebration of community service and spiritual growth. Register for volunteering today.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1604514685562-f4b4bb6473d4?q=80&w=2000&auto=format&fit=crop",
    title: "Meditation & Mindfulness",
    subtitle: "Find your inner silence in our daily morning meditation sessions starting at 5:00 AM.",
  }
];

export const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-[80vh] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="h-full w-full object-cover sepia-filter"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
            <motion.span
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-temple-gold uppercase tracking-[0.3em] text-sm mb-4 font-medium"
            >
              Shirdi Sai Seva Asthaan
            </motion.span>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-white text-5xl md:text-7xl font-serif mb-6 max-w-4xl"
            >
              {slides[current].title}
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-white/80 text-lg md:text-xl font-light max-w-2xl mb-8"
            >
              {slides[current].subtitle}
            </motion.p>
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="px-8 py-3 border border-white/30 text-white hover:bg-white hover:text-stone-900 transition-all duration-300 rounded-full text-sm uppercase tracking-widest"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 transition-all duration-500 rounded-full ${
              current === i ? "w-8 bg-temple-gold" : "w-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
