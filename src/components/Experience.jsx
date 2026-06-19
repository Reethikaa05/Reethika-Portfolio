import React from 'react';

const Experience = () => {
  const experiences = [
    {
      role: 'Java Full Stack Developer Intern',
      company: 'Infosys Springboard',
      type: 'Remote',
      duration: 'Nov 2025 – Jan 2026',
      bullets: [
        'Developed cloud-native full-stack applications using Java 17, Spring Boot, Angular, React, REST APIs, and SQL, improving modularity and maintainability by 30%.',
        'Built secure microservices architecture with JWT/OAuth2 authentication and optimized CI/CD pipelines, reducing deployment time by 25%.',
        'Designed and implemented EcoBazaar – Carbon Footprint AI Assistant, integrating AI-driven insights and conversational workflows, increasing user engagement by 35%.'
      ]
    },
    {
      role: 'Frontend Developer Intern',
      company: 'Edunet Foundation',
      type: 'Remote',
      duration: 'Aug 2025 – Oct 2025',
      bullets: [
        'Developed responsive and accessible user interfaces using React, TypeScript, HTML5, and CSS3, improving performance score by 20%.',
        'Integrated REST APIs and WebSockets to build real-time dashboards supporting 1K+ users.',
        'Applied UI/UX best practices, state management, and reusable components to enhance user experience and reduce frontend defects by 15%.'
      ]
    },
    {
      role: 'Software Engineering Intern',
      company: 'Internship Studio',
      type: 'Remote',
      duration: 'May 2024 – Jul 2024',
      bullets: [
        'Designed modern UI/UX interfaces with responsive design and accessibility standards.',
        'Integrated frontend applications with backend RESTful services, improving API response efficiency by 18%.',
        'Contributed in Agile development cycles, focusing on usability testing and performance optimization.'
      ]
    },
    {
      role: 'Software Engineering Intern',
      company: 'Pantech Solutions',
      type: 'Remote',
      duration: 'Jan 2024 – Apr 2024',
      bullets: [
        'Built Python-based data pipelines using Pandas and NumPy for preprocessing large datasets, improving processing efficiency by 25%.',
        'Developed and evaluated Machine Learning models (Scikit-learn, TensorFlow) and explored LLM/RAG-based AI workflows.',
        'Deployed containerized ML services using Docker with monitoring integration to enhance scalability and reliability.'
      ]
    },
    {
      role: 'Software Engineering Intern',
      company: 'Postulate Infotech',
      type: 'Tuticorin, TN',
      duration: 'Sep 2022 – Oct 2022',
      bullets: [
        'Developed backend modules and REST APIs with structured logging and exception handling, improving system stability by 15%.',
        'Optimized SQL queries and database schemas (MySQL/PostgreSQL), reducing response time by 20%.',
        'Performed API testing, debugging, and Linux-based troubleshooting in collaborative development environments.'
      ]
    }
  ];

  return (
    <section id="experience" className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-gray-900">
      {/* Decorative gradient glowing orb */}
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#ff2a2a]/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div data-aos="fade-up" className="mb-20 text-center">
          <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-4 uppercase tracking-[0.15em] bg-[#ff2a2a]/5">
            Career Timeline
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
            Professional Internships
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto mt-4 font-medium leading-relaxed">
            Hands-on training, core development cycles, and practical experience across full-stack systems and AI architectures.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative w-full">
          
          {/* Vertical central line (desktop) / left line (mobile) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#ff2a2a] via-red-900 to-gray-900 transform md:-translate-x-1/2 z-0"></div>

          <div className="space-y-16">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx} 
                  className={`flex flex-col md:flex-row items-stretch w-full relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Bullet Marker (Pulsing) */}
                  <div className="absolute left-4 md:left-1/2 top-8 w-6 h-6 rounded-full bg-[#ff2a2a] border-4 border-black transform -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(255,42,42,0.6)] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                  </div>

                  {/* Left block: Spacer for desktop */}
                  <div className="hidden md:block w-1/2"></div>

                  {/* Right block: Content Card */}
                  <div 
                    data-aos={isEven ? "fade-left" : "fade-right"}
                    className="w-full md:w-[45%] pl-10 md:pl-0"
                  >
                    <div className="bg-[#111111] border border-gray-800 rounded-3xl p-6 md:p-8 shadow-xl hover:border-[#ff2a2a]/30 transition-all duration-500 hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)] relative group overflow-hidden">
                      {/* Floating hover background indicator */}
                      <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#ff2a2a]/5 group-hover:bg-[#ff2a2a]/10 transition-colors duration-500 rounded-full blur-xl"></div>
                      
                      <span className="text-xs font-bold text-[#ff2a2a] font-mono tracking-widest uppercase bg-[#ff2a2a]/10 px-3 py-1 rounded-full">{exp.duration}</span>
                      
                      <h3 className="text-xl md:text-2xl font-black text-white mt-4 group-hover:text-[#ff2a2a] transition-colors duration-300">{exp.role}</h3>
                      <p className="text-sm font-semibold text-gray-400 mt-1">{exp.company} <span className="text-gray-600 font-normal">| {exp.type}</span></p>
                      
                      <ul className="mt-6 space-y-3">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="text-gray-300 text-sm leading-relaxed flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 bg-[#ff2a2a] rounded-full shrink-0 mt-2"></span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
