
import React from 'react';

const AppStoreBadge: React.FC = () => (
    <a href="#" aria-label="Download on the App Store">
        <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" className="h-12"/>
    </a>
);

const GooglePlayBadge: React.FC = () => (
    <a href="#" aria-label="Get it on Google Play">
        <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get it on Google Play" className="h-12"/>
    </a>
);

const FinalCTA: React.FC = () => {
  return (
    <section id="cta" className="bg-[#0F3D2E]">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
                <h2 className="text-3xl font-display font-extrabold text-white sm:text-4xl">Ready for your Best Shot?</h2>
                <p className="mt-4 text-lg text-gray-300">Download the app today and start transforming your practice sessions.</p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                    <AppStoreBadge />
                    <GooglePlayBadge />
                </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-6">
                <div className="bg-white p-4 rounded-lg">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://example.com/bestshot" alt="QR code to download the app" width="150" height="150" />
                </div>
                <div className="text-white text-center sm:text-left">
                    <p className="font-semibold">Scan to download</p>
                    <p className="text-sm text-gray-300">Works with your phone's camera.</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
