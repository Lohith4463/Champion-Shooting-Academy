import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      <style>
        {`
          @keyframes bullet-trail {
            0% {
              transform: translateX(-100vw) scaleX(0.3);
              opacity: 0;
            }
            30% {
              opacity: 1;
            }
            70% {
              opacity: 1;
            }
            100% {
              transform: translateX(100vw) scaleX(1.5);
              opacity: 0;
            }
          }
          .animate-bullet {
            animation: bullet-trail 3.5s ease-out 2s infinite;
          }
        `}
      </style>
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-rifle-in-the-hands-of-a-shooter-in-a-shooting-33678-large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="relative z-20 container mx-auto px-6">
        
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
            <svg width="200" height="4" viewBox="0 0 200 4" className="animate-bullet" style={{ filter: 'drop-shadow(0 0 5px rgba(251, 191, 36, 0.7))' }}>
                <defs>
                    <linearGradient id="bulletGradient" x1="0%" y1="50%" x2="100%" y2="50%">
                        <stop offset="0%" style={{stopColor: 'rgba(251, 191, 36, 0)'}} />
                        <stop offset="80%" style={{stopColor: 'rgba(251, 191, 36, 1)'}} />
                        <stop offset="100%" style={{stopColor: 'rgba(255, 255, 255, 1)'}} />
                    </linearGradient>
                </defs>
                <path d="M 0 2 H 200" stroke="url(#bulletGradient)" strokeWidth="4" />
            </svg>
        </div>

        <div className="relative z-30">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold uppercase tracking-widest leading-tight">
              Aim for <span className="text-amber-400">Excellence</span>
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-gray-300">
              Welcome to Champion Shooting Academy, Kakinada's premier destination for professional 10m Air Rifle and Air Pistol training.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-block bg-amber-500 text-gray-900 font-bold py-3 px-8 rounded-full text-lg uppercase tracking-wider transition-transform duration-300 hover:bg-amber-400 hover:scale-105"
            >
              Join Today
            </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;