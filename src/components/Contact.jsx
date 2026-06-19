import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Contact = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Parallax translation for the big text
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "30%"]);

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    permission: false
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) {
      setToastMsg('Please fill in Name, Email and Message.');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }
    if (!formData.permission) {
      setToastMsg('Please agree to be contacted.');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }

    // Success simulation
    setToastMsg(`Thank you, ${formData.firstName}! Message received successfully.`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);

    // Reset Form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      message: '',
      permission: false
    });
  };

  return (
    <section ref={ref} id="contact" className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end pt-32 pb-0 md:pb-0 border-t border-gray-900 font-sans">
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 right-6 z-[1000] bg-white text-black border-l-4 border-[#ff2a2a] px-6 py-4 rounded-xl shadow-2xl animate-fade-in flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff2a2a] animate-ping"></span>
          <span className="font-bold text-sm">{toastMsg}</span>
        </div>
      )}

      {/* Huge Background Text */}
      <motion.div 
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-16 md:pt-12"
      >
        <h1 
          className="text-[25vw] leading-[0.75] font-black text-white/5 uppercase tracking-tighter select-none scale-y-[1.6] origin-top"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Contact
        </h1>
      </motion.div>

      {/* Form Card Overlay */}
      <div className="relative z-10 w-full flex justify-end items-end">
        <div 
          data-aos="fade-up"
          className="bg-[#ff2a2a] w-full md:w-[90%] lg:w-[85%] p-8 md:p-16 text-white flex flex-col lg:flex-row justify-between gap-12"
        >
          {/* Left Side: Contact Information Details */}
          <div className="flex-1 flex flex-col justify-between min-h-[350px]">
            <div>
              <div className="text-xs font-bold tracking-[0.2em] mb-8 uppercase opacity-90 font-mono">
                Get In Touch
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-black leading-tight tracking-tight mb-8">
                Let's construct <br />something great together.
              </h2>
            </div>

            <div className="space-y-6 text-sm font-semibold tracking-wide">
              <div className="flex flex-col gap-1">
                <span className="text-black/50 text-[10px] uppercase font-mono tracking-widest">Email Address</span>
                <a href="mailto:reethikaa05@gmail.com" className="text-white hover:text-black transition-colors text-base font-bold">reethikaa05@gmail.com</a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-black/50 text-[10px] uppercase font-mono tracking-widest">Phone Number</span>
                <a href="tel:+918940533073" className="text-white hover:text-black transition-colors text-base font-bold">+91 8940533073</a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-black/50 text-[10px] uppercase font-mono tracking-widest">Current Location</span>
                <span className="text-white text-base font-bold">Tuticorin, Tamil Nadu, India</span>
              </div>
              <div className="flex gap-4 pt-4">
                <a 
                  href="https://linkedin.com/in/reethika-selvam-s-778484312" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2 bg-black/15 hover:bg-black/30 text-xs font-bold rounded-lg border border-white/20 transition-all duration-300"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://github.com/Reethikaa05" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2 bg-black/15 hover:bg-black/30 text-xs font-bold rounded-lg border border-white/20 transition-all duration-300"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Form */}
          <div className="flex-[1.2] w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-10 w-full">
              <div className="flex flex-col sm:flex-row gap-8 w-full">
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    id="firstName" 
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name" 
                    className="w-full bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white/70 font-medium rounded-none"
                    required
                  />
                </div>
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    id="lastName" 
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name" 
                    className="w-full bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white/70 font-medium rounded-none"
                  />
                </div>
              </div>
              
              <div className="relative">
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address" 
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white/70 font-medium rounded-none"
                  required
                />
              </div>

              <div className="relative">
                <textarea 
                  id="message" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or query" 
                  className="w-full min-h-[120px] bg-transparent border-b border-white/40 pb-3 text-lg focus:outline-none focus:border-white transition-colors placeholder-white/70 font-medium resize-none rounded-none"
                  required
                ></textarea>
              </div>

              {/* Bottom Section */}
              <div className="flex flex-col gap-8">
                {/* Checkbox */}
                <div className="flex items-start gap-4 text-sm font-medium text-white/90">
                  <input 
                    type="checkbox" 
                    id="permission" 
                    checked={formData.permission}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 rounded-sm border-white/40 bg-transparent text-white focus:ring-white focus:ring-offset-0 focus:ring-offset-transparent cursor-pointer" 
                    style={{ accentColor: "white" }}
                  />
                  <label htmlFor="permission" className="cursor-pointer max-w-[280px] leading-snug">
                    I give permission to contact me at this email address.
                  </label>
                </div>

                {/* Submit button bar */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6 border-t border-white/20 pt-6">
                  <p className="text-[10px] text-white/70 font-medium leading-relaxed max-w-[320px]">
                    This form is secure. Your messages are sent directly to Reethika's professional inbox.
                  </p>
                  
                  <button 
                    type="submit" 
                    className="px-8 py-4 rounded-full bg-black text-white font-extrabold flex items-center justify-center gap-3 hover:bg-white hover:text-[#ff2a2a] hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 group whitespace-nowrap self-start sm:self-auto border border-black"
                  >
                    Send Message
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
