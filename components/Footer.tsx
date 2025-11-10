
import React from 'react';

const Footer: React.FC = () => {
  const footerLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Support', href: '#' },
    { name: 'Press Kit', href: '#' },
  ];
  
  const legalLinks = [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
  ];

  return (
    <footer className="bg-white dark:bg-[#1C1C1E] border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-screen-xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-display font-bold text-xl text-[#0F3D2E] dark:text-white">Best Shot</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Practice smarter. Swing anywhere.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 dark:text-gray-200">Product</h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.map(link => (
                <li key={link.name}><a href={link.href} className="text-sm text-gray-500 dark:text-gray-400 hover:underline">{link.name}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 dark:text-gray-200">Legal</h4>
            <ul className="mt-4 space-y-2">
               {legalLinks.map(link => (
                <li key={link.name}><a href={link.href} className="text-sm text-gray-500 dark:text-gray-400 hover:underline">{link.name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">&copy; {new Date().getFullYear()} Best Shot, Inc. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
                {/* Social Icons would go here */}
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
