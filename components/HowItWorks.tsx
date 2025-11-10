
import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    { number: 1, title: 'Pick your setup', description: 'Choose environment, wind and club.' },
    { number: 2, title: 'Hit and track', description: 'Record via device sensors or paired hardware.' },
    { number: 3, title: 'Get drills', description: 'Personalized sessions target your exact dispersion and miss patterns.' },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
            <h2 className="text-3xl font-display font-extrabold text-[#0F3D2E] dark:text-white sm:text-4xl">Get started in minutes.</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">A simple flow to a better game.</p>
        </div>
        <div className="mt-16 relative">
          <div className="absolute left-1/2 top-4 bottom-4 w-0.5 bg-gray-200 dark:bg-gray-700 hidden md:block" aria-hidden="true"></div>
          <div className="grid md:grid-cols-3 gap-16">
            {steps.map((step, index) => (
              <div key={step.number} className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-[#2D7A4B] text-white rounded-full mx-auto font-bold text-xl">{step.number}</div>
                <h3 className="mt-6 text-xl font-bold font-display text-[#0F3D2E] dark:text-[#CDE7F5]">{step.title}</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">{step.description}</p>
                 <img src={`https://picsum.photos/seed/howitworks${index}/300/200`} alt={step.title} className="mt-6 rounded-lg shadow-md mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
