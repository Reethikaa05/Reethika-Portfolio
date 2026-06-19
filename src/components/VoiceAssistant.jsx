import React, { useState, useEffect, useRef } from 'react';

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [micError, setMicError] = useState('');
  const [micSupported, setMicSupported] = useState(true);
  
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  // Reethika's spoken bio text
  const spokenBio = `Hi, I am Reethika Selvam S, a Software Engineer and Full Stack Developer from Tuticorin, India. I am a gold medalist in MCA and a university rank holder. I have hands-on experience building scalable backend microservices, robust web APIs, and responsive frontends. Ask me to scroll to a section like achievements, projects, skills, or experience, and I'll take you there!`;

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicSupported(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = false;
    rec.lang = 'en-US';

    rec.onstart = () => {
      setIsListening(true);
      setMicError('');
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onerror = (e) => {
      console.error('Speech recognition error', e);
      if (e.error === 'not-allowed') {
        setMicError('Microphone access denied.');
      } else {
        setMicError(`Error: ${e.error}`);
      }
      setIsListening(false);
    };

    rec.onresult = (event) => {
      const last = event.results.length - 1;
      const cmd = event.results[last][0].transcript.trim().toLowerCase();
      setTranscript(`You said: "${cmd}"`);
      handleVoiceCommand(cmd);
    };

    recognitionRef.current = rec;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  // Process Voice Commands
  const handleVoiceCommand = (command) => {
    let responseText = '';

    if (command.includes('about') || command.includes('who are you') || command.includes('introduce')) {
      scrollToSection('about');
      speakText('Sure, let me tell you about myself. ' + spokenBio);
      return;
    } else if (command.includes('skills') || command.includes('languages') || command.includes('tech stack')) {
      scrollToSection('skills');
      responseText = "Scrolling to the technical skills section. Reethika is highly skilled in Java, Python, React, and databases.";
    } else if (command.includes('experience') || command.includes('internship') || command.includes('work')) {
      scrollToSection('experience');
      responseText = "Navigating to experience. Reethika has completed 5 internships, including Infosys Springboard and Edunet Foundation.";
    } else if (command.includes('project') || command.includes('creation') || command.includes('portfolio')) {
      scrollToSection('projects');
      responseText = "Navigating to projects. Check out her AI Resume Screener and LLM Document Intelligence Platform.";
    } else if (command.includes('achievement') || command.includes('milestone') || command.includes('certification') || command.includes('hackathon')) {
      scrollToSection('achievements');
      responseText = "Navigating to achievements. Reethika is a university gold medalist, national hackathon finalist, and holds certifications from Accenture, Tata, and Infosys.";
    } else if (command.includes('contact') || command.includes('email') || command.includes('phone') || command.includes('reach')) {
      scrollToSection('contact');
      responseText = "Here is the contact section. Reethika's email is reethikaa05@gmail.com and phone is +91 8940533073.";
    } else if (command.includes('stop') || command.includes('pause') || command.includes('mute') || command.includes('cancel')) {
      if (synthRef.current) {
        synthRef.current.cancel();
        setIsSpeaking(false);
      }
      return;
    } else {
      setTranscript(`Heard: "${command}" (Say: "go to projects", "about", etc.)`);
      return;
    }

    if (responseText) {
      speakText(responseText);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Speaks Text using Web Speech API
  const speakText = (text) => {
    if (!synthRef.current) return;
    
    // Cancel any ongoing speaking
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    // Try to select a nice English voice
    const voices = synthRef.current.getVoices();
    const englishVoice = voices.find(voice => voice.lang.startsWith('en') && voice.name.includes('Google')) || 
                        voices.find(voice => voice.lang.startsWith('en')) || 
                        voices[0];
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    synthRef.current.speak(utterance);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      if (synthRef.current) synthRef.current.cancel(); // Stop talking when starting to listen
      setIsSpeaking(false);
      recognitionRef.current.start();
    }
  };

  const startBioIntro = () => {
    speakText(spokenBio);
  };

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
      
      {/* Expanded Glassmorphic Console */}
      {isOpen && (
        <div className="w-80 md:w-96 bg-black/80 border border-white/10 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl animate-fade-in-up flex flex-col gap-5">
          
          {/* Header */}
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff2a2a] animate-pulse"></span>
              <h4 className="text-white font-extrabold text-sm tracking-wide uppercase">Voice Assistant</h4>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors p-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Visual Waveform (Animates when Speaking or Listening) */}
          <div className="flex justify-center items-end h-12 gap-1.5 my-2">
            {(isSpeaking || isListening) ? (
              <>
                <div className="w-1.5 h-8 bg-[#ff2a2a] rounded-full wave-bar"></div>
                <div className="w-1.5 h-12 bg-[#ff2a2a] rounded-full wave-bar"></div>
                <div className="w-1.5 h-6 bg-[#ff2a2a] rounded-full wave-bar"></div>
                <div className="w-1.5 h-10 bg-[#ff2a2a] rounded-full wave-bar"></div>
                <div className="w-1.5 h-7 bg-[#ff2a2a] rounded-full wave-bar"></div>
              </>
            ) : (
              <div className="w-full flex items-center justify-center text-xs text-gray-500 font-mono italic">
                Standby Mode
              </div>
            )}
          </div>

          {/* Assistant Speech Bio Trigger */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col gap-3">
            <span className="text-[10px] font-bold text-[#ff2a2a] tracking-widest font-mono uppercase">Audio Narrative</span>
            <p className="text-xs text-gray-300 leading-normal">
              Listen to a quick interactive spoken bio summarizing Reethika's achievements.
            </p>
            <div className="flex gap-2">
              {!isSpeaking ? (
                <button 
                  onClick={startBioIntro}
                  className="px-4 py-2 bg-[#ff2a2a] hover:bg-red-600 text-white text-xs font-bold rounded-full transition-all duration-300 shadow-md flex items-center gap-1.5"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Play Bio
                </button>
              ) : (
                <button 
                  onClick={stopSpeaking}
                  className="px-4 py-2 bg-white text-black hover:bg-gray-200 text-xs font-bold rounded-full transition-all duration-300 shadow-md flex items-center gap-1.5"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                  Stop Bio
                </button>
              )}
            </div>
          </div>

          {/* Voice Command Section */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[10px] font-bold text-gray-400 tracking-widest font-mono uppercase">Voice Commands (Speech-to-Text)</span>
            
            {micSupported ? (
              <button 
                onClick={toggleListening}
                className={`py-3 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg border ${
                  isListening 
                    ? 'bg-emerald-600/10 border-emerald-500/30 text-emerald-400 animate-pulse' 
                    : 'bg-white/5 border-white/10 text-gray-200 hover:bg-white/10'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {isListening ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                  )}
                </svg>
                {isListening ? 'Listening... Click to Pause' : 'Enable Mic Navigation'}
              </button>
            ) : (
              <div className="text-[11px] text-gray-500 font-semibold bg-white/5 p-2 rounded-xl border border-white/5">
                Speech-to-text not supported in this browser.
              </div>
            )}

            {/* Mic error/success labels */}
            {micError && <span className="text-[11px] text-red-400 font-medium">{micError}</span>}
            {transcript && <span className="text-xs text-emerald-400 font-mono tracking-wide mt-1 bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded-xl">{transcript}</span>}
          </div>

          {/* Command Help Checklist */}
          <div className="text-[10px] text-gray-500 leading-normal border-t border-white/10 pt-3 flex flex-col gap-1.5 font-mono">
            <span className="font-bold text-gray-400 uppercase">Try Saying:</span>
            <span>🗣️ "Go to about" / "Who are you?"</span>
            <span>🗣️ "Go to projects" / "Go to experience"</span>
            <span>🗣️ "Go to achievements" / "Go to skills"</span>
            <span>🗣️ "Go to contact"</span>
          </div>

        </div>
      )}

      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white transition-all duration-500 shadow-2xl transform hover:scale-110 relative ${
          isOpen 
            ? 'bg-white text-black rotate-90' 
            : 'bg-[#ff2a2a] hover:bg-red-600 hover:shadow-[0_0_25px_rgba(255,42,42,0.6)]'
        }`}
      >
        {/* Pulsing Outer Aura when active */}
        {(isSpeaking || isListening) && (
          <span className="absolute inset-0 rounded-full bg-[#ff2a2a] opacity-50 animate-ping z-0 pointer-events-none"></span>
        )}
        
        {/* Icon toggle */}
        <div className="z-10">
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
            </svg>
          )}
        </div>
      </button>

    </div>
  );
};

export default VoiceAssistant;
