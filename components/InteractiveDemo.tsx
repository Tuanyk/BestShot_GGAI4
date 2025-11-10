
import React, { useState } from 'react';

const InteractiveDemo: React.FC = () => {
  const [wind, setWind] = useState('Breeze');
  const [direction, setDirection] = useState(180);
  const [temp, setTemp] = useState('Neutral');
  const [elevation, setElevation] = useState('+1k ft');

  return (
    <section id="demo" className="py-20 sm:py-24 bg-[#CDE7F5]/30 dark:bg-[#0F3D2E]/30">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
            <h2 className="text-3xl font-display font-extrabold text-[#0F3D2E] dark:text-white sm:text-4xl">Feel the difference.</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Best Shot adapts ball flight with realistic physics, not just graphics.</p>
        </div>
        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src="https://picsum.photos/seed/golf-demo/800/600" alt="App demo showing a golf shot" className="rounded-xl shadow-lg w-full" />
            <div className="absolute top-4 right-4 bg-black/50 text-white p-4 rounded-lg font-numeric">
                <p>Carry: <span className="text-green-400 font-bold">+7 yds</span></p>
                <p>Spin: <span className="text-red-400 font-bold">-300 rpm</span></p>
            </div>
          </div>
          <div className="bg-white dark:bg-[#1C1C1E] p-8 rounded-lg shadow-2xl space-y-6">
            <div>
              <label className="font-semibold text-gray-700 dark:text-gray-300">Wind</label>
              <div className="mt-2 grid grid-cols-3 gap-2 rounded-lg bg-gray-200 dark:bg-gray-700 p-1">
                {['Off', 'Breeze', 'Gust'].map(w => (
                  <button key={w} onClick={() => setWind(w)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${wind === w ? 'bg-[#2D7A4B] text-white shadow' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>{w}</button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="direction" className="font-semibold text-gray-700 dark:text-gray-300 flex justify-between">
                <span>Direction</span>
                <span className="font-numeric">{direction}°</span>
              </label>
              <input id="direction" type="range" min="0" max="360" value={direction} onChange={e => setDirection(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 mt-2" />
            </div>
            <div>
              <label className="font-semibold text-gray-700 dark:text-gray-300">Temp / Air Density</label>
              <div className="mt-2 grid grid-cols-3 gap-2 rounded-lg bg-gray-200 dark:bg-gray-700 p-1">
                 {['Cool', 'Neutral', 'Hot'].map(t => (
                  <button key={t} onClick={() => setTemp(t)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${temp === t ? 'bg-[#2D7A4B] text-white shadow' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>{t}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="font-semibold text-gray-700 dark:text-gray-300">Elevation</label>
               <div className="mt-2 grid grid-cols-3 gap-2 rounded-lg bg-gray-200 dark:bg-gray-700 p-1">
                 {['Sea level', '+1k ft', '+5k ft'].map(e => (
                  <button key={e} onClick={() => setElevation(e)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${elevation === e ? 'bg-[#2D7A4B] text-white shadow' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'}`}>{e}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemo;
