import React, { useState } from 'react';

const Achievements = () => {
  const categories = [
    { id: 'all', label: 'All Achievements' },
    { id: 'hackathons', label: 'Hackathons & Events' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'academic', label: 'Academic Honors' }
  ];

  const achievementData = [
    // Hackathons & Events
    {
      title: "Smart India Hackathon",
      organization: "Ministry of Education, Govt of India",
      description: "Developed innovative software prototype solving real-world challenges, selected as team lead representing university.",
      category: "hackathons",
      tag: "National Finalist",
      icon: (
        <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.467 5.99 5.99 0 0 0-1.925 3.546 5.974 5.974 0 0 1-2.133-1A3.75 3.75 0 0 0 12 18Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.467 5.99 5.99 0 0 0-1.925 3.546 5.974 5.974 0 0 1-2.133-1A3.75 3.75 0 0 0 12 18ZM12 2.25V4.5m5.303.197-1.591 1.591M21.75 12h-2.25m-.197 5.303-1.591-1.591M12 21.75V19.5m-5.303-.197 1.591-1.591M2.25 12h2.25m.197-5.303 1.591 1.591" />
        </svg>
      )
    },
    {
      title: "GDSC Solution Challenge",
      organization: "Google Developer Student Clubs",
      description: "Designed a sustainable app tackling UN Sustainable Development Goals, implementing cloud-native tools.",
      category: "hackathons",
      tag: "Global Participant",
      icon: (
        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.778.099-1.533.284-2.253" />
        </svg>
      )
    },
    {
      title: "State Level Paper Presentation",
      organization: "MS University Tech-Symposium",
      description: "Won First Prize for presenting research on next-generation cloud architectures and microservices design patterns.",
      category: "hackathons",
      tag: "1st Prize Winner",
      icon: (
        <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9" />
        </svg>
      )
    },

    // Certifications
    {
      title: "React & Full Stack Development",
      organization: "Infosys Springboard",
      description: "Comprehensive credentials covering React component state, routing, REST API integration, and performance optimization.",
      category: "certifications",
      tag: "Professional",
      icon: (
        <svg className="w-6 h-6 text-teal-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.746 3.746 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.746 3.746 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
        </svg>
      )
    },
    {
      title: "Accenture Software Engineering",
      organization: "Forage / Accenture",
      description: "Completed virtual workspace simulation representing architectural refactoring, agile design, and security modeling.",
      category: "certifications",
      tag: "Industrial",
      icon: (
        <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
        </svg>
      )
    },
    {
      title: "Tata GenAI Virtual Experience",
      organization: "Forage / Tata",
      description: "Focused on deploying LLM prompting systems, semantic search capabilities, and generative text applications.",
      category: "certifications",
      tag: "GenAI Specialization",
      icon: (
        <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 21l8.905-8.14a.75.75 0 0 0-.018-1.127l-8.918-7.82a.75.75 0 0 0-1.25.56v10.56a.75.75 0 0 0 .076.327ZM16.2 12l-5.188-4.549v9.098L16.2 12Z" />
        </svg>
      )
    },

    // Academic Honors
    {
      title: "University Gold Medalist (MCA)",
      organization: "Manonmaniam Sundaranar University",
      description: "Ranked #1 across the entire department and university candidates, recognized for overall academic excellence.",
      category: "academic",
      tag: "First Rank / Gold Medal",
      icon: (
        <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
        </svg>
      )
    },
    {
      title: "3rd Rank Holder (B.Sc. CS)",
      organization: "Holy Cross Home Science College / MSU",
      description: "Graduated with 9.2/10 CGPA, ranking 3rd overall in the university's B.Sc. Computer Science program.",
      category: "academic",
      tag: "Top 3 Rank",
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0a50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M22.5 12v4.5m-1.5-1.5 1.5 1.5-1.5 1.5" />
        </svg>
      )
    }
  ];

  const [activeTab, setActiveTab] = useState('all');

  const filteredData = activeTab === 'all' 
    ? achievementData 
    : achievementData.filter(item => item.category === activeTab);

  return (
    <section id="achievements" className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-gray-900">
      {/* Decorative gradient glowing orb */}
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#ff2a2a]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div data-aos="fade-up" className="mb-16 text-center">
          <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-4 uppercase tracking-[0.15em] bg-[#ff2a2a]/5">
            Milestones & Ranks
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-8">
            Achievements & Certifications
          </h2>

          {/* Categories Tab Selector */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === cat.id
                    ? 'bg-[#ff2a2a] text-white shadow-[0_10px_20px_rgba(255,42,42,0.3)]'
                    : 'bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item, index) => (
            <div 
              key={index} 
              data-aos="fade-up" 
              data-aos-delay={index * 100}
              className="bg-[#111] border border-gray-800 rounded-3xl p-6 hover:border-[#ff2a2a]/30 hover:shadow-[0_15px_30px_rgba(255,42,42,0.08)] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Accent Gradient */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#ff2a2a]/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div>
                {/* Header Icon + Tag */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-[#ff2a2a]/10 group-hover:border-[#ff2a2a]/35 transition-colors duration-300">
                    {item.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#ff2a2a] border border-[#ff2a2a]/10">
                    {item.tag}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-white text-lg font-extrabold mb-2 group-hover:text-[#ff2a2a] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 font-bold uppercase font-mono tracking-wider mb-4">
                  {item.organization}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium">
                  {item.description}
                </p>
              </div>

              {/* Action/Deco Link */}
              <div className="flex items-center text-xs text-[#ff2a2a] font-bold tracking-wider uppercase gap-1.5 mt-auto">
                <span>Verified Credential</span>
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
