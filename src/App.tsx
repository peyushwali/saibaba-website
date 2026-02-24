import React from 'react';
import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { Footer } from './components/Footer';
import { Calendar, Clock, MapPin, Users, Heart, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-temple-gold/30">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <HeroCarousel />

        {/* Welcome Section */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="mystical-gradient absolute inset-0 pointer-events-none" />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block p-3 rounded-full bg-temple-gold/10 text-temple-gold mb-8"
            >
              <Sparkles size={24} />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-serif text-stone-900 mb-8"
            >
              Om Sai Ram. Welcome to Shirdi Sai Seva Asthaan.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-stone-600 leading-relaxed font-light mb-12"
            >
              Nestled in the heart of West Orange, our temple is a sacred space for spiritual growth, 
              community service, and divine connection. We follow the eternal teachings of Sai Baba, 
              emphasizing the unity of all religions and the power of selfless love.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
            >
              <div className="p-8 rounded-3xl bg-white border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <Heart className="text-temple-gold mb-4" size={28} />
                <h3 className="text-xl font-serif mb-3">Shraddha</h3>
                <p className="text-sm text-stone-500 leading-relaxed">
                  Unwavering faith in the divine presence and the guru's guidance.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-white border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <Clock className="text-temple-gold mb-4" size={28} />
                <h3 className="text-xl font-serif mb-3">Saburi</h3>
                <p className="text-sm text-stone-500 leading-relaxed">
                  Patience and perseverance in the spiritual journey and daily life.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-white border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <Users className="text-temple-gold mb-4" size={28} />
                <h3 className="text-xl font-serif mb-3">Seva</h3>
                <p className="text-sm text-stone-500 leading-relaxed">
                  Selfless service to humanity as the highest form of worship.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Daily Schedule Section */}
        <section className="py-24 bg-stone-50 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-temple-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block">Divine Routine</span>
                <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8">Daily Temple Schedule</h2>
                <p className="text-stone-600 mb-10 font-light leading-relaxed">
                  Experience the rhythm of devotion through our daily Aartis and prayers. 
                  Each session is designed to bring peace to the mind and joy to the soul.
                </p>
                
                <div className="space-y-6">
                  {[
                    { time: '6:00 AM', event: 'Kakad Aarti (Morning)', desc: 'The awakening of the divine presence.' },
                    { time: '12:00 PM', event: 'Madhyan Aarti (Noon)', desc: 'Mid-day prayers and offerings.' },
                    { time: '6:30 PM', event: 'Dhoop Aarti (Evening)', desc: 'Evening prayers at sunset.' },
                    { time: '8:30 PM', event: 'Shej Aarti (Night)', desc: 'Final prayers before the temple rests.' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6 pb-6 border-b border-stone-200 last:border-0">
                      <span className="text-temple-gold font-serif text-xl min-w-[100px]">{item.time}</span>
                      <div>
                        <h4 className="font-medium text-stone-900 mb-1">{item.event}</h4>
                        <p className="text-sm text-stone-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1590050752117-23a9d7fc6f8a?q=80&w=1000&auto=format&fit=crop" 
                    alt="Temple Interior" 
                    className="w-full h-full object-cover sepia-filter"
                  />
                </div>
                <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
                  <p className="text-stone-600 italic font-serif text-lg">
                    "Why fear when I am here? Cast all your burdens on Me and I shall bear them."
                  </p>
                  <p className="text-temple-gold text-sm mt-4 font-semibold uppercase tracking-widest">— Shirdi Sai Baba</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Upcoming Events Section */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <span className="text-temple-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block">Community</span>
                <h2 className="text-4xl md:text-5xl font-serif text-stone-900">Upcoming Events</h2>
              </div>
              <button className="text-stone-900 border-b border-stone-900 pb-1 text-sm uppercase tracking-widest font-medium hover:text-temple-gold hover:border-temple-gold transition-all">
                View All Events
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  date: 'MAR 15',
                  title: 'Holi Celebration',
                  desc: 'A festival of colors and joy. Join us for special bhajans and community lunch.',
                  img: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=800&auto=format&fit=crop'
                },
                {
                  date: 'APR 02',
                  title: 'Ram Navami',
                  desc: 'Celebrating the birth of Lord Rama with grand processions and spiritual discourses.',
                  img: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=800&auto=format&fit=crop'
                },
                {
                  date: 'MAY 10',
                  title: 'Annual Seva Day',
                  desc: 'A day dedicated to serving the local community in West Orange through various initiatives.',
                  img: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=800&auto=format&fit=crop'
                }
              ].map((event, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-6">
                    <img 
                      src={event.img} 
                      alt={event.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 sepia-filter"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-2xl text-center">
                      <span className="block text-xs font-bold text-stone-400 uppercase tracking-tighter">{event.date.split(' ')[0]}</span>
                      <span className="block text-xl font-serif text-stone-900 leading-none">{event.date.split(' ')[1]}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif text-stone-900 mb-3 group-hover:text-temple-gold transition-colors">{event.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-4">{event.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Visit Us Section */}
        <section className="py-24 bg-temple-maroon text-white px-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
              <path d="M50 0 L100 50 L50 100 L0 50 Z" />
            </svg>
          </div>
          
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <span className="text-temple-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block">Visit Us</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">Find Peace in West Orange</h2>
              <p className="text-white/70 mb-10 font-light leading-relaxed text-lg">
                We are conveniently located at 23 Laurel Ave. Whether you are seeking spiritual guidance, 
                a quiet place to meditate, or a vibrant community to serve with, our doors are always open.
              </p>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/10 text-temple-gold">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Location</h4>
                    <p className="text-white/60 text-sm">23 Laurel Ave, West Orange, NJ 07052</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/10 text-temple-gold">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Best Time to Visit</h4>
                    <p className="text-white/60 text-sm">Thursdays for Maha Aarti or Weekend mornings for community prayers.</p>
                  </div>
                </div>
              </div>

              <button className="bg-white text-temple-maroon px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-temple-gold hover:text-white transition-all duration-300">
                Get Directions
              </button>
            </div>

            <div className="h-[500px] rounded-[40px] overflow-hidden shadow-2xl border-4 border-white/10">
              {/* Placeholder for Map or Temple Exterior Image */}
              <img 
                src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1000&auto=format&fit=crop" 
                alt="Temple Location" 
                className="w-full h-full object-cover grayscale opacity-80"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
