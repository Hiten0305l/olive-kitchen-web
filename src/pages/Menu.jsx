import React from 'react';
import { motion } from 'framer-motion';

const Menu = () => {
  const categories = [
    { name: "Signatures", items: ["Zingy Parcel", "Olive Special Pizza", "Butter Chicken Pasta"] },
    { name: "Beverages", items: ["Artisanal Cold Brew", "Fresh Mint Mojito", "Hazlenut Latte"] },
    { name: "Desserts", items: ["Choco Lava Cake", "Tiramisu", "Saffron Cheesecake"] }
  ];

  return (
    <div className="pt-40 pb-20 container mx-auto px-6 md:px-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold italic mb-4">Our Culinary Menu</h1>
        <div className="w-24 h-1 bg-[#d4af37] mx-auto" />
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {categories.map((cat, idx) => (
          <motion.div 
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="space-y-8"
          >
            <h2 className="text-2xl font-bold text-[#d4af37] border-b border-[#d4af37]/30 pb-2 italic">{cat.name}</h2>
            <div className="space-y-6">
              {cat.items.map(item => (
                <div key={item} className="group cursor-pointer">
                  <div className="flex justify-between items-end mb-1">
                    <h3 className="text-lg font-semibold group-hover:text-[#d4af37] transition-colors">{item}</h3>
                    <div className="flex-1 border-b border-dotted border-white/20 mx-2 mb-1.5" />
                    <span className="text-gray-400 font-mono">$12.00</span>
                  </div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest italic">Classic Recipe • Fresh Ingredients</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
