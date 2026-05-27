import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  // Using useState to manage form inputs
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  // Using useState to manage submission status
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    // Simulate API call
    setSubmitted(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="pt-40 pb-20 container mx-auto px-6 md:px-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-16"
      >
        {/* Div 1: Contact Info */}
        <div className="flex-1 space-y-8">
          <div>
            <h2 className="text-[#d4af37] tracking-[0.2em] font-bold text-sm mb-4 uppercase">Contact Info</h2>
            <h1 className="text-5xl font-bold mb-6 italic">Hello, Let's be in touch</h1>
          </div>
          
          <div className="space-y-6">
            <ContactItem 
              icon={<Phone className="text-[#d4af37]" />} 
              label="Contact No" 
              value="+91 70555-00015" 
            />
            <ContactItem 
              icon={<MapPin className="text-[#d4af37]" />} 
              label="Place" 
              value="123 Gourmet Lane, Culinary District, New Delhi" 
            />
            <ContactItem 
              icon={<Mail className="text-[#d4af37]" />} 
              label="Email" 
              value="hello@olivekitchen.com" 
            />
          </div>
        </div>

        {/* Div 2: Mail Us Form with State management */}
        <div className="flex-1 bg-white/5 p-10 rounded-3xl border border-white/10 shadow-2xl min-h-[500px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h2 className="text-3xl font-bold mb-2">Mail us</h2>
                <p className="text-gray-400 mb-8">Have a question? We'd love to hear from you.</p>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <input 
                      name="name"
                      type="text" 
                      placeholder="Name" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-[#111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#d4af37] transition-colors" 
                    />
                    <input 
                      name="phone"
                      type="text" 
                      placeholder="Phone No" 
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-[#111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#d4af37] transition-colors" 
                    />
                  </div>
                  <input 
                    name="email"
                    type="email" 
                    placeholder="Email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#d4af37] transition-colors" 
                  />
                  <textarea 
                    name="message"
                    placeholder="Message" 
                    rows="4" 
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#d4af37] transition-colors resize-none"
                  ></textarea>
                  
                  <button type="submit" className="w-full bg-[#d4af37] text-[#0a0a0a] font-bold py-4 rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2 group">
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    SEND MESSAGE
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <CheckCircle size={64} className="text-[#d4af37] mx-auto mb-6" />
                <h2 className="text-3xl font-bold mb-4">Message Sent!</h2>
                <p className="text-gray-400 mb-8 font-medium">
                  Thank you, <span className="text-white italic">{formData.name}</span>. <br />
                  We have received your message and will get back to you soon.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-[#d4af37] font-bold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

const ContactItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors group">
    <div className="mt-1">{icon}</div>
    <div>
      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</h4>
      <p className="text-lg font-medium">{value}</p>
    </div>
  </div>
);

export default Contact;
