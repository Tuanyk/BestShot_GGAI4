
import React from 'react';

const SocialProof: React.FC = () => {
  const logos = ['GOLF.com', 'Golf Digest', 'MyGolfSpy', 'Forbes', 'TechCrunch'];
  const stats = [
    { value: '1.2M+', label: 'Sessions' },
    { value: '5M+', label: 'Shots Tracked' },
    { value: '120+', label: 'Countries' },
  ];

  return (
    <div className="bg-[#D7C9A3]/20 dark:bg-[#0F3D2E]/20 py-12 sm:py-16">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-8 items-center">
            <div className="lg:col-span-1">
                <p className="text-center lg:text-left text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    As featured in
                </p>
                <div className="mt-4 flex flex-wrap justify-center lg:justify-start items-center gap-x-8 gap-y-4">
                    {logos.map((logo) => (
                    <span key={logo} className="text-gray-400 dark:text-gray-500 font-medium text-lg italic">{logo}</span>
                    ))}
                </div>
            </div>
             <div className="col-span-2 md:col-span-2 lg:col-span-1">
                 <div className="grid grid-cols-3 gap-4 text-center">
                    {stats.map((stat) => (
                        <div key={stat.label}>
                        <p className="font-numeric font-bold text-3xl md:text-4xl text-[#0F3D2E] dark:text-[#CDE7F5]">{stat.value}</p>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SocialProof;
