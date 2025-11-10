
import React from 'react';

const AppStoreBadge: React.FC = () => (
    <a href="#" aria-label="Download on the App Store">
        <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" className="h-12"/>
    </a>
);

const GooglePlayBadge: React.FC = () => (
    <a href="#" aria-label="Get it on Google Play">
        <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get it on Google Play" className="h-12"/>
    </a>
);


const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0F3D2E] to-[#CDE7F5] dark:from-[#0F3D2E] dark:to-[#1C1C1E] py-20 md:py-32">
       <div className="absolute inset-0 bg-black opacity-10 dark:opacity-30"></div>
       <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              Practice smarter. <br/> Swing anywhere.
            </h1>
            <p className="mt-6 text-lg text-sky-100 dark:text-gray-300 max-w-xl mx-auto md:mx-0">
              Best Shot is a 3D golf practice app that simulates wind, air density, and course conditions—so every session feels real.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <AppStoreBadge />
              <GooglePlayBadge />
            </div>
            <div className="mt-6 text-center md:text-left">
                <a href="#" className="text-white hover:underline">Watch 30s demo</a>
            </div>
            <div className="mt-8 flex items-center justify-center md:justify-start space-x-2 text-sky-200 dark:text-gray-400">
                <div className="flex space-x-1 text-yellow-400">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p className="text-sm">4.8 average from 12k+ golfers</p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-w-3 aspect-h-5">
              <img 
                src="https://picsum.photos/seed/golfapp1/400/600" 
                alt="Best Shot app interface showing shot tracer" 
                className="rounded-3xl shadow-2xl transform rotate-3"
              />
            </div>
            <div className="absolute -top-8 -left-8 aspect-w-3 aspect-h-5 hidden lg:block">
              <img 
                src="https://picsum.photos/seed/golfapp2/400/600" 
                alt="Best Shot app interface showing wind overlay" 
                className="rounded-3xl shadow-2xl transform -rotate-6 opacity-70"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
