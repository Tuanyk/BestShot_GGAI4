
import React, { useState } from 'react';

const Environments: React.FC = () => {
  const environments = ['Coastal Links', 'Mountain', 'Parkland', 'Night Range'];
  const clubs = ['Driver', '7-Iron', 'Wedge'];

  const [activeEnv, setActiveEnv] = useState(environments[0]);
  const [activeClub, setActiveClub] = useState(clubs[1]);

  return (
    <section id="environments" className="py-20 sm:py-24">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
            <h2 className="text-3xl font-display font-extrabold text-[#0F3D2E] dark:text-white sm:text-4xl">Practice for any course.</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Switch environments and clubs to prepare for your next round. Weather presets are mapped to typical locales.</p>
        </div>
        <div className="mt-12">
          <div className="flex justify-center flex-wrap gap-2 p-1 bg-gray-200 dark:bg-gray-800 rounded-lg">
            {environments.map(env => (
              <button key={env} onClick={() => setActiveEnv(env)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeEnv === env ? 'bg-white dark:bg-[#1C1C1E] text-[#0F3D2E] dark:text-white shadow' : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700'}`}>{env}</button>
            ))}
          </div>
          <div className="flex justify-center flex-wrap gap-2 mt-4">
            {clubs.map(club => (
              <button key={club} onClick={() => setActiveClub(club)} className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${activeClub === club ? 'bg-[#2D7A4B] text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'}`}>{club}</button>
            ))}
          </div>
        </div>
        <div className="mt-12 aspect-w-16 aspect-h-9">
            <img src={`https://picsum.photos/seed/${activeEnv.replace(/\s+/g, '-')}/1200/675`} alt={`${activeEnv} environment`} className="w-full h-full object-cover rounded-xl shadow-lg" />
        </div>
      </div>
    </section>
  );
};

export default Environments;
