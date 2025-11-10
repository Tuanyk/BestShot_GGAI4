
import React from 'react';

const WindIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#2D7A4B] dark:text-[#CDE7F5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const GlobeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#2D7A4B] dark:text-[#CDE7F5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.881 4.002l.07.019a2 2 0 011.95 1.54l.02.07.01.04.01.04a2 2 0 01-1.54 1.95l-.07.02-.04.01-.04.01a2 2 0 01-1.95-1.54l-.02-.07-.01-.04-.01-.04a2 2 0 011.54-1.95zM12 21a9 9 0 100-18 9 9 0 000 18z" /></svg>;
const ChartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#2D7A4B] dark:text-[#CDE7F5]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;

const props = [
  {
    icon: <WindIcon />,
    title: 'Real-world physics',
    description: 'Wind, air density, temperature & elevation modeled in real time.',
    anchor: '#demo'
  },
  {
    icon: <GlobeIcon />,
    title: '3D practice anywhere',
    description: 'Range, links, or mountain course. Build muscle memory from home.',
    anchor: '#environments'
  },
  {
    icon: <ChartIcon />,
    title: 'Actionable feedback',
    description: 'Shot tracer, dispersion maps, and drills tuned to your misses.',
    anchor: '#analytics'
  },
];

const ValueProps: React.FC = () => {
  return (
    <section id="features" className="py-20 sm:py-24">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
             <h2 className="text-3xl font-display font-extrabold text-[#0F3D2E] dark:text-white sm:text-4xl">The ultimate training ground.</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Practice with purpose. See real results.</p>
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {props.map((prop) => (
            <a href={prop.anchor} key={prop.title} className="group p-8 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex justify-center items-center">{prop.icon}</div>
              <h3 className="mt-4 text-xl font-bold font-display text-[#0F3D2E] dark:text-[#CDE7F5]">{prop.title}</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">{prop.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
