
import React from 'react';

const Analytics: React.FC = () => {
    const metrics = ['Carry', 'Total Distance', 'Club Speed', 'Ball Speed', 'Launch Angle', 'Spin', 'Peak Height', 'Offline'];

  return (
    <section id="analytics" className="py-20 sm:py-24 bg-[#0F3D2E]">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-3xl font-display font-extrabold text-white sm:text-4xl">Turn raw numbers into a better next swing.</h2>
            <p className="mt-4 text-lg text-gray-300">
                Track every shot, understand your patterns, and get AI-powered coaching to improve faster.
            </p>
            <div className="mt-8 p-6 bg-black/20 rounded-lg">
                <h3 className="font-semibold">Your Miss: <span className="text-yellow-400">Push fade, 12 yds right</span></h3>
                <p className="mt-2 text-gray-300">→ Suggested drill: Lead-wrist bow at impact (5 reps).</p>
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 font-numeric">
                {metrics.map(metric => (
                    <div key={metric} className="p-3 bg-black/20 rounded">
                        <p className="text-xs text-gray-400">{metric}</p>
                        <p className="text-lg font-semibold text-white">--</p>
                    </div>
                ))}
            </div>
          </div>
          <div>
            <img src="https://picsum.photos/seed/analytics-plot/600/500" alt="Shot dispersion plot" className="rounded-lg shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
