
import React, { useState, useCallback } from 'react';

const testimonials = [
  {
    quote: "Cut my 7-iron dispersion by 22% in 3 weeks. The feedback is unlike any other app I've used.",
    name: "Alex Johnson",
    title: "12 Handicap",
    avatar: "https://picsum.photos/seed/user1/100/100"
  },
  {
    quote: "Being able to practice in simulated crosswinds from my living room is a game-changer for tournament prep.",
    name: "Samantha Lee",
    title: "Pro Golfer",
    avatar: "https://picsum.photos/seed/user2/100/100"
  },
  {
    quote: "Finally, an app that feels like it was designed by actual golfers. The physics engine is incredibly realistic.",
    name: "Michael Chen",
    title: "App Developer & Golfer",
    avatar: "https://picsum.photos/seed/user3/100/100"
  }
];

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
  }, [current]);
  
  const prev = useCallback(() => {
    setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
  }, [current]);

  return (
    <section id="reviews" className="py-20 sm:py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-display font-extrabold text-[#0F3D2E] dark:text-white sm:text-4xl">Loved by golfers of all levels.</h2>
        <div className="mt-12 relative overflow-hidden h-64">
          {testimonials.map((testimonial, index) => (
            <div key={index} className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'}`}>
              <blockquote className="text-xl italic font-medium text-gray-800 dark:text-gray-200">
                “{testimonial.quote}”
              </blockquote>
              <div className="mt-6 flex items-center justify-center space-x-3">
                <img className="h-12 w-12 rounded-full" src={testimonial.avatar} alt={testimonial.name} />
                <div>
                  <p className="font-bold text-[#0F3D2E] dark:text-[#CDE7F5]">{testimonial.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center space-x-3">
           <button onClick={prev} className="p-2 rounded-full bg-white dark:bg-gray-800 shadow hover:bg-gray-100 dark:hover:bg-gray-700 transition" aria-label="Previous testimonial">
              <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
           </button>
           <button onClick={next} className="p-2 rounded-full bg-white dark:bg-gray-800 shadow hover:bg-gray-100 dark:hover:bg-gray-700 transition" aria-label="Next testimonial">
              <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
           </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
