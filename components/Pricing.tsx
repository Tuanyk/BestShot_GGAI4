
import React from 'react';

const CheckIcon = () => <svg className="w-5 h-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>;

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 sm:py-24">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-display font-extrabold text-[#0F3D2E] dark:text-white sm:text-4xl">Simple, transparent pricing.</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Start free. Upgrade anytime. Cancel anytime.</p>
        </div>
        <div className="mt-16 grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-8 flex flex-col">
            <h3 className="text-2xl font-bold font-display text-[#0F3D2E] dark:text-white">Free</h3>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Perfect for getting started and tracking basic progress.</p>
            <div className="mt-6">
              <span className="text-4xl font-extrabold font-display">$0</span>
              <span className="text-base font-medium text-gray-500 dark:text-gray-400">/ forever</span>
            </div>
            <ul className="mt-8 space-y-4 text-gray-600 dark:text-gray-400">
              <li className="flex items-start"><CheckIcon /><span className="ml-3">3 environments</span></li>
              <li className="flex items-start"><CheckIcon /><span className="ml-3">Basic metrics</span></li>
              <li className="flex items-start"><CheckIcon /><span className="ml-3">Limited drills</span></li>
            </ul>
            <div className="mt-auto pt-8">
              <a href="#" className="w-full block text-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-[#0F3D2E] dark:text-white font-semibold py-3 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">Start free</a>
            </div>
          </div>
          {/* Pro Plan */}
          <div className="border-2 border-[#2D7A4B] rounded-lg p-8 flex flex-col relative">
            <span className="absolute top-0 -translate-y-1/2 bg-[#2D7A4B] text-white text-xs font-semibold px-3 py-1 rounded-full">Most Popular</span>
            <h3 className="text-2xl font-bold font-display text-[#0F3D2E] dark:text-white">Pro</h3>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Unlock your full potential with advanced analytics and personalized coaching.</p>
            <div className="mt-6">
              <span className="text-4xl font-extrabold font-display">$14.99</span>
              <span className="text-base font-medium text-gray-500 dark:text-gray-400">/ month</span>
            </div>
             <ul className="mt-8 space-y-4 text-gray-600 dark:text-gray-400">
              <li className="flex items-start"><CheckIcon /><span className="ml-3">All environments & weather</span></li>
              <li className="flex items-start"><CheckIcon /><span className="ml-3">Full analytics & trends</span></li>
              <li className="flex items-start"><CheckIcon /><span className="ml-3">Personalized drills & plans</span></li>
              <li className="flex items-start"><CheckIcon /><span className="ml-3">Priority updates</span></li>
            </ul>
            <div className="mt-auto pt-8">
              <a href="#" className="w-full block text-center bg-[#0F3D2E] text-white font-semibold py-3 rounded-md hover:bg-[#2D7A4B] transition-colors">Go Pro – 7-day trial</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
