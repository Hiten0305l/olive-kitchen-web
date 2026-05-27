import React from 'react';
import { motion } from 'framer-motion';
import { Truck } from 'lucide-react';

const Delivery = () => {
  return (
    <div className="pt-40 pb-20 container mx-auto px-6 text-center min-h-[80vh] flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl p-12 bg-white/5 border border-white/10 rounded-[3rem] shadow-2xl relative overflow-hidden"
      >
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/10 blur-3xl -mr-16 -mt-16" />
        
        <div className="mb-8 bg-[#d4af37]/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto border-2 border-[#d4af37]/30">
          <Truck size={40} className="text-[#d4af37]" />
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold mb-6 italic">Delivery Service Status</h1>
        
        <p className="text-gray-300 text-lg leading-relaxed border-l-4 border-[#d4af37] pl-6 py-2 bg-white/5 text-left">
          Delivery is currently <span className="text-[#d4af37] font-bold underline decoration-2 underline-offset-4 tracking-wider uppercase text-sm ml-1">unavailable</span> due to ongoing road constructions in the area. 
        </p>
        
        <div className="mt-10 pt-8 border-t border-white/5 text-sm text-gray-500">
          Please visit us for dine-in or takeaway. 
          <br /> We appreciate your patience.
        </div>
      </motion.div>
    </div>
  );
};

export default Delivery;
