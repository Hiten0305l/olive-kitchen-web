import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Calendar, Utensils } from 'lucide-react';
import chocoLava from '../assets/choco-lava.png';
import tacoImg from '../assets/taco.png';
import zingy from '../assets/zingy_p.jpeg'
const Home = () => {
  return (
    <div className="pt-32">
      {/* Welcome Section */}
      <section className="container mx-auto px-6 md:px-12 py-16 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6 italic"
          >
            Welcome to <span className="text-[#d4af37]">Olive Kitchen</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4 text-gray-400 text-lg md:text-xl max-w-xl mx-auto md:mx-0"
          >
            <p>Experience the finest blend of traditional flavors and modern culinary artistry.</p>
            <p>A place where every meal is a celebration of taste and togetherness.</p>
          </motion.div>
        </div>

        {/* Logo Placeholder (Since I ran out of quota) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-[#d4af37]/20 to-[#d4af37]/5 rounded-full flex items-center justify-center border-2 border-[#d4af37]/30 shadow-[0_0_50px_rgba(212,175,55,0.1)]"
        >
          <div className="text-center group cursor-pointer">
            <Utensils className="w-20 h-20 text-[#d4af37] mx-auto mb-2 group-hover:rotate-12 transition-transform" />
            <span className="text-2xl font-bold tracking-widest text-[#d4af37]">OLIVE KITCHEN</span>
          </div>
        </motion.div>
      </section>

      {/* Info Cards Section */}
      <section className="bg-[#111111] py-16 border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-3 gap-8">
            <InfoCard icon={<MapPin className="text-[#d4af37]" />} title="Locate Us" desc="123 Gourment Lane, Culinary District, CA 90210" />
            <InfoCard icon={<Clock className="text-[#d4af37]" />} title="Open Hours" desc="Mon-Sun: 11:00 AM - 11:00 PM" />
            <InfoCard icon={<Calendar className="text-[#d4af37]" />} title="Reservation" desc="Call +91 70555-00015 to book" />
          </div>
        </div>
      </section>

      {/* What's New Section */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold italic mb-4">What's New</h2>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto" />
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <NewItem title="Choco Lava Cake" img={chocoLava} desc="Decadent molten core within a moist chocolate shell." />
          <NewItem title="Taco Mexican" img={tacoImg} desc="Authentic spices, fresh veggies, and premium meat." />
          <NewItem title="Zingy Parcel" img={zingy} desc="Spicy paneer wrapped in a crispy golden crust." />
        </div>
      </section>
    </div>
  );
};

const InfoCard = ({ icon, title, desc }) => (
  <div className="flex flex-col items-center text-center p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-[#d4af37]/50 transition-all group">
    <div className="mb-4 transform group-hover:scale-110 transition-transform">{icon}</div>
    <h3 className="text-xl font-bold mb-2 tracking-wide uppercase">{title}</h3>
    <p className="text-gray-400">{desc}</p>
  </div>
);

const NewItem = ({ title, img, desc }) => (
  <div className="flex-1 bg-white/5 rounded-3xl overflow-hidden border border-white/10 hover:border-[#d4af37]/30 transition-all group">
    <div className="h-64 overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
    </div>
    <div className="p-8">
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 mb-6">{desc}</p>
      <button className="text-[#d4af37] font-bold tracking-widest hover:translate-x-2 transition-transform flex items-center gap-2 uppercase text-sm">
        Details →
      </button>
    </div>
  </div>
);

export default Home;
