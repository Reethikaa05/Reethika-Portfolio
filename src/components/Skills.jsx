import React, { useState } from 'react';

const Skills = () => {
  const categories = [
    { id: 'programming', label: 'Languages' },
    { id: 'ai-ml', label: 'AI & Machine Learning' },
    { id: 'backend-devops', label: 'Backend & DevOps' },
    { id: 'frontend', label: 'Frontend & UI' },
    { id: 'databases', label: 'Databases' }
  ];

  const skillData = {
    programming: [
      { name: 'Java', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'SQL', level: 80 },
      { name: 'C/C++', level: 75 },
      { name: 'R / Bash', level: 70 }
    ],
    'ai-ml': [
      { name: 'Large Language Models (LLMs)', level: 90 },
      { name: 'Retrieval-Augmented Generation (RAG)', level: 85 },
      { name: 'Prompt Engineering & OpenAI APIs', level: 90 },
      { name: 'Hugging Face Transformers / BERT', level: 80 },
      { name: 'Machine Learning (Scikit-learn)', level: 85 },
      { name: 'Deep Learning (PyTorch / TensorFlow / CNNs)', level: 75 }
    ],
    'backend-devops': [
      { name: 'Spring Boot (Java Microservices)', level: 85 },
      { name: 'FastAPI / Flask (Python)', level: 90 },
      { name: 'Node.js / Express.js', level: 80 },
      { name: 'Docker Containerization', level: 85 },
      { name: 'AWS Cloud Services (EC2, S3)', level: 80 },
      { name: 'MLOps (MLflow, DVC, Prometheus, Grafana)', level: 75 }
    ],
    frontend: [
      { name: 'React.js / React Native', level: 90 },
      { name: 'HTML5 / CSS3', level: 90 },
      { name: 'TypeScript', level: 80 },
      { name: 'Angular', level: 75 },
      { name: 'Tailwind CSS / Responsive Design', level: 90 }
    ],
    databases: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB (NoSQL)', level: 80 },
      { name: 'Firebase (Realtime DB / Auth)', level: 85 },
      { name: 'SQLite', level: 75 }
    ]
  };

  const [activeTab, setActiveTab] = useState('programming');

  return (
    <section id="skills" className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-gray-900">
      {/* Decorative gradient glowing orb */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#ff2a2a]/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div data-aos="fade-up" className="mb-16 text-center md:text-left">
          <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-4 uppercase tracking-[0.15em] bg-[#ff2a2a]/5">
            Technical Stack
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
            Professional Skillset
          </h2>
        </div>

        {/* Layout Grid */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left Column: Categories Selector */}
          <div data-aos="fade-right" className="w-full lg:w-1/4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-hide shrink-0 border-b lg:border-b-0 lg:border-r border-gray-800 pr-0 lg:pr-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`w-full text-left px-5 py-3.5 rounded-xl font-bold transition-all duration-300 whitespace-nowrap lg:whitespace-normal ${
                  activeTab === cat.id
                    ? 'bg-[#ff2a2a] text-white shadow-[0_10px_25px_rgba(255,42,42,0.25)] border-l-4 border-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5 bg-transparent'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Right Column: Skill Bars list */}
          <div data-aos="fade-left" className="flex-1 w-full">
            <div className="bg-[#111111] border border-gray-800 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#ff2a2a]/10 to-transparent blur-md"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                {skillData[activeTab].map((skill, index) => (
                  <div key={index} className="flex flex-col gap-3 group">
                    <div className="flex justify-between items-center text-sm font-semibold tracking-wide">
                      <span className="text-gray-200 group-hover:text-[#ff2a2a] transition-colors duration-300">{skill.name}</span>
                      <span className="text-gray-400 font-mono">{skill.level}%</span>
                    </div>
                    {/* Progress Track */}
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      {/* Bar Fill */}
                      <div 
                        className="h-full bg-gradient-to-r from-[#ff2a2a] to-red-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(255,42,42,0.5)]"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Core computer science details footer */}
            <div data-aos="fade-up" className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex flex-col">
                <span className="text-xs text-[#ff2a2a] font-bold uppercase tracking-widest font-mono">Core CS Fundamentals</span>
                <p className="text-sm text-gray-300 font-semibold mt-1">Data Structures & Algorithms • Object-Oriented Programming (OOP) • System Design • OS • Networks</p>
              </div>
              <span className="px-3.5 py-1 bg-[#ff2a2a]/10 border border-[#ff2a2a]/30 text-[#ff2a2a] text-xs font-bold font-mono rounded-full whitespace-nowrap self-start sm:self-auto">Solid Foundation</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;
