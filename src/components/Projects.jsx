import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'AI-Powered Resume Screening System',
      category: 'AI & NLP',
      tech: ['Python', 'BERT', 'FastAPI', 'Hugging Face', 'React', 'Azure AI'],
      description: 'An NLP candidate evaluation platform using Transformer models (BERT) to analyze and rank resumes. Built semantic similarity pipelines using embedding-based ranking, document matching, and a responsive React dashboard with RAG-ready enterprise AI search.',
      metrics: '30% Faster Screening'
    },
    {
      title: 'LLM-Based Document Intelligence Platform',
      category: 'Generative AI',
      tech: ['Python', 'OpenAI APIs', 'RAG', 'FastAPI', 'Azure AI', 'Pandas'],
      description: 'A document intelligence system leveraging Large Language Models and prompt engineering. Implemented Retrieval-Augmented Generation (RAG) pipelines for contextual Q&A over enterprise documents with robust chunking and indexing.',
      metrics: '18% Higher Accuracy'
    },
    {
      title: 'ImageCraft AI — GenAI Enhancer',
      category: 'Mobile & AI',
      tech: ['React Native', 'Node.js', 'REST APIs', 'AWS S3', 'Docker'],
      description: 'A scalable GenAI image enhancement system. Implemented secure storage integration with AWS S3, containerized backend deployment using Docker, and automated performance monitoring to optimize image-processing tasks.',
      metrics: '30% Latency Reduction'
    },
    {
      title: 'Android CV Manager App',
      category: 'Cloud & Mobile',
      tech: ['Android (Java)', 'Firebase', 'AWS EC2', 'REST APIs', 'PDF Gen'],
      description: 'A cloud-based full-stack mobile resume system supporting over 1,000 users. Integrates real-time Firebase indexing, dynamic PDF generation, and secure RBAC services deployed on AWS EC2 instances.',
      metrics: '25% Better Performance'
    }
  ];

  return (
    <section id="projects" className="bg-[#0a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-gray-900">
      {/* Decorative gradient glowing orb */}
      <div className="absolute top-1/3 left-2/3 w-80 h-80 bg-[#ff2a2a]/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div data-aos="fade-up" className="mb-16 text-center md:text-left">
          <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-4 uppercase tracking-[0.15em] bg-[#ff2a2a]/5">
            Key Creations
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
            Featured Projects
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {projects.map((proj, idx) => (
            <div 
              key={idx}
              data-aos="fade-up"
              data-aos-delay={idx * 150}
              className="bg-[#111111] border border-gray-800 rounded-3xl p-8 shadow-xl hover:border-[#ff2a2a]/40 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(255,42,42,0.15)] flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Corner decorative light */}
              <div className="absolute -top-12 -left-12 w-24 h-24 bg-gradient-to-br from-[#ff2a2a]/10 to-transparent blur-md rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              
              <div>
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-[#ff2a2a] font-mono tracking-widest uppercase bg-[#ff2a2a]/10 px-3 py-1 rounded-full">{proj.category}</span>
                  <span className="text-xs font-semibold text-gray-500 font-mono flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    {proj.metrics}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-black text-white mb-4 group-hover:text-[#ff2a2a] transition-colors duration-300">
                  {proj.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6 font-medium">
                  {proj.description}
                </p>
              </div>

              {/* Tech Badges Footer */}
              <div>
                <div className="w-full h-[1px] bg-gray-800/80 my-4"></div>
                <div className="flex flex-wrap gap-2">
                  {proj.tech.map((t, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
