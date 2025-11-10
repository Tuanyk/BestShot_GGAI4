
import React, { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const faqs: FAQItemProps[] = [
  {
    question: "How accurate are the physics?",
    answer: "Our physics engine is built on real-world ball flight data and models variables like air density, temperature, spin decay, and wind effects to provide highly accurate simulations for practice."
  },
  {
    question: "Do I need extra hardware?",
    answer: "No extra hardware is required! Best Shot uses your phone's built-in sensors to track your swing. For even greater accuracy, you can optionally pair it with supported launch monitors."
  },
  {
    question: "Does it work indoors?",
    answer: "Yes, Best Shot is perfect for indoor practice. Simply set up in a safe area where you can swing freely, and the app will do the rest, simulating an outdoor environment on your screen."
  },
  {
    question: "Can coaches use it with students?",
    answer: "Absolutely. Coaches can use Best Shot to analyze student data remotely, assign specific drills based on dispersion patterns, and track progress over time, making it a powerful tool for modern golf instruction."
  },
   {
    question: "What phones are supported?",
    answer: "Best Shot is available for modern iOS and Android devices. For the best experience, we recommend using a phone with a high-quality gyroscope and accelerometer, typically found in models from the last 3-4 years."
  }
];

const AccordionItem: React.FC<{ faq: FAQItemProps }> = ({ faq }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-200 dark:border-gray-700 py-6">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left">
                <span className="text-lg font-medium text-gray-800 dark:text-gray-200">{faq.question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </span>
            </button>
            {isOpen && (
                <div className="mt-4 text-gray-600 dark:text-gray-400">
                    {faq.answer}
                </div>
            )}
        </div>
    );
}


const FAQ: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-display font-extrabold text-center text-[#0F3D2E] dark:text-white sm:text-4xl">Frequently Asked Questions</h2>
        <div className="mt-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
