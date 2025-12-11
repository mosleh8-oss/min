import React, { useState, useEffect } from 'react';
import HeartBackground from './components/HeartBackground';
import PoemGenerator from './components/PoemGenerator';
import { LOVE_REASONS, GALLERY_IMAGES } from './constants';

const App: React.FC = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [activeReason, setActiveReason] = useState<number | null>(null);

  useEffect(() => {
    // Simple entrance animation trigger
    const timer = setTimeout(() => setShowMessage(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen w-full font-serif-sc">
      <HeartBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center z-10">
        <div className={`transition-all duration-1000 transform ${showMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block p-2 px-6 rounded-full bg-white/60 backdrop-blur-sm border border-pink-200 text-pink-600 mb-6 shadow-sm">
            💖 给最特别的你
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-4 font-handwriting tracking-wide">
            农秋敏
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 font-light max-w-lg mx-auto leading-relaxed">
            在这个喧嚣的世界里，<br/>
            你是我唯一想停留的港湾。
          </p>
          
          <div className="animate-bounce mt-8">
            <a href="#letter" className="text-pink-500 opacity-80 hover:opacity-100 transition-opacity">
              <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13l-7 7-7-7m14-8l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
        
        {/* Floating Abstract Images */}
        <div className="absolute top-1/4 left-10 md:left-1/4 w-32 h-40 bg-white p-2 rounded-lg shadow-lg rotate-[-6deg] animate-float hidden md:block opacity-80 hover:opacity-100 transition-opacity">
           <img src={GALLERY_IMAGES[0]} alt="Memory 1" className="w-full h-full object-cover rounded" />
        </div>
        <div className="absolute bottom-1/4 right-10 md:right-1/4 w-32 h-40 bg-white p-2 rounded-lg shadow-lg rotate-[6deg] animate-float-delayed hidden md:block opacity-80 hover:opacity-100 transition-opacity">
           <img src={GALLERY_IMAGES[1]} alt="Memory 2" className="w-full h-full object-cover rounded" />
        </div>
      </section>

      {/* Love Letter Section */}
      <section id="letter" className="relative py-20 px-4 z-10 bg-white/40 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 font-handwriting">
            喜欢你的理由
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LOVE_REASONS.map((reason) => (
              <div 
                key={reason.id}
                onMouseEnter={() => setActiveReason(reason.id)}
                onMouseLeave={() => setActiveReason(null)}
                className={`bg-white p-8 rounded-2xl shadow-lg transition-all duration-300 transform border border-pink-50 cursor-default
                  ${activeReason === reason.id ? 'scale-105 shadow-pink-200/50 -translate-y-2' : 'hover:shadow-xl'}
                `}
              >
                <div className="text-4xl mb-4 transform transition-transform duration-300 hover:scale-110">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 font-serif-sc">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Poet Section */}
      <section className="relative py-20 px-4 z-10">
        <div className="max-w-4xl mx-auto">
           <PoemGenerator />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-10 text-center z-10 text-pink-800/60 text-sm font-serif-sc">
        <p>Made with ❤️ exclusively for Nong Qiumin</p>
        <p className="mt-2 text-xs opacity-60">Forever & Always</p>
      </footer>
    </div>
  );
};

export default App;