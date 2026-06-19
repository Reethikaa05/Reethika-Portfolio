import React from 'react';
import profileImage from '../assets/about/avatar.png';

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-24 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-4 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500 border border-gray-800">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-white/10 mb-4">
                <img 
                  src={profileImage} 
                  alt="Reethika Selvam S" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* ID Badge Info */}
              <div className="text-center">
                <h3 className="text-white font-bold text-lg tracking-tight">Reethika Selvam S</h3>
                <p className="text-red-500 font-mono text-xs font-semibold tracking-wider uppercase mt-1">Software Engineer</p>
                <div className="w-full h-[1px] bg-gray-800 my-3"></div>
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                  <span>ID: 8940533</span>
                  <span>LOC: TN, INDIA</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-6">About Me</h2>
          
          <div className="space-y-6 text-lg font-medium leading-relaxed max-w-3xl text-red-50">
            <p>
              Hi, I'm <span className="text-black text-xl font-black tracking-wide uppercase">Reethika Selvam S</span>, a gold medalist MCA graduate based in Tuticorin, India. I specialize in designing and implementing scalable backend web applications, robust service layers, and responsive frontend systems.
            </p>
            <p>
              My expertise spans modern software engineering paradigms (Object-Oriented Programming, MVC, and System Design) and responsive, cloud-native full-stack systems. I have completed several engineering internships at Infosys Springboard, Edunet Foundation, and Pantech Solutions, where I optimized system performance, streamlined deployment pipelines, and built robust microservices.
            </p>
          </div>

          {/* Education timeline list */}
          <div className="mt-10 max-w-3xl">
            <h3 className="text-xl font-extrabold text-black mb-6 uppercase tracking-wider">Education</h3>
            
            <div className="space-y-6">
              {/* Ed 1 */}
              <div className="bg-black/15 backdrop-blur-md rounded-2xl p-5 border border-white/10 hover:bg-black/20 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                  <h4 className="text-lg font-black text-white">Master of Computer Applications (MCA)</h4>
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-black text-[#ff2a2a] whitespace-nowrap self-start sm:self-auto">2023 – 2025</span>
                </div>
                <p className="text-sm font-semibold text-red-200">Manonmaniam Sundaranar University, Tirunelveli</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-white/10 text-white border border-white/20">CGPA: 8.3/10</span>
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">Gold Medalist</span>
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-blue-500/20 text-blue-200 border border-blue-500/40">University Rank Holder</span>
                </div>
              </div>

              {/* Ed 2 */}
              <div className="bg-black/15 backdrop-blur-md rounded-2xl p-5 border border-white/10 hover:bg-black/20 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                  <h4 className="text-lg font-black text-white">B.Sc. Computer Science</h4>
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-black text-[#ff2a2a] whitespace-nowrap self-start sm:self-auto">2020 – 2023</span>
                </div>
                <p className="text-sm font-semibold text-red-200">Holy Cross Home Science College, Tuticorin</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-white/10 text-white border border-white/20">CGPA: 9.2/10</span>
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">3rd Rank</span>
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-blue-500/20 text-blue-200 border border-blue-500/40">University Rank Holder</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0a0a0a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-10 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-10 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
