import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, Users } from 'lucide-react';
import { PopupNotification } from './PopupNotification';

// Type for dynamic components
type DynamicComponent = React.ComponentType | null;

export const Home = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [FeaturesComponent, setFeaturesComponent] = useState<DynamicComponent>(null);
  const [CTASectionComponent, setCTASectionComponent] = useState<DynamicComponent>(null);

  // Handle "Coming Soon" popup
  const handleComingSoon = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  // Handle video ready event
  const handleVideoLoaded = () => {
    setVideoLoaded(true);
  };

  // Dynamically import Features and CTASection
  useEffect(() => {
    import('./Features').then((module) => {
      setFeaturesComponent(() => module.default);
    });
    import('./CTASection').then((module) => {
      setCTASectionComponent(() => module.default);
    });
  }, []);

  return (
    <div className="relative">
      <PopupNotification show={showPopup} />

      {/* Hero Section */}
      <div className="relative pt-10 pb-4 overflow-hidden bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center pt-10">
            {/* Heading with gradient text */}
            <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Welcome to the
              </span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 mt-2">
                Cosmic Capybaras
              </span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
              Join the adventure in a universe where Cosmic Capybaras and VoidBeasts roam the cosmos.
            </p>

            {/* Call-to-action buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/pro-pass"
                className="px-6 py-3 rounded-lg text-white font-medium bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
                onClick={handleComingSoon}
              >
                <Wallet className="w-5 h-5" />
                Get a Pro Pass
              </Link>
              <Link
                to="/community"
                className="px-6 py-3 rounded-lg text-white font-medium bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 transition-all duration-200 shadow-lg flex items-center justify-center gap-2"
              >
                <Users className="w-5 h-5" />
                Join Community
              </Link>
            </div>

            {/* Video Section with Placeholder */}
            <div className="mt-6 flex justify-center">
              <div className="relative w-full max-w-md h-64 md:h-96 rounded-lg overflow-hidden">
                {/* Placeholder Image */}
                <img
                  src="/KingAbyssus.png" // Low-res placeholder (~10-20 KB)
                  alt="Placeholder Cosmic Capybara"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${videoLoaded ? 'opacity-0' : 'opacity-100'}`}
                  loading="lazy"
                />

                {/* Optimized MP4 Video */}
                <video
                  src="/fast.mp4" // Path to public/fast.mp4
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onCanPlay={handleVideoLoaded}

                  aria-label="Cosmic Capybara animation"
                >
                  <source src="/fast.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section - Manual Lazy Loading */}
      {FeaturesComponent ? (
        <FeaturesComponent />
      ) : (
        <div className="h-32 flex items-center justify-center bg-gray-900">
          <div className="w-8 h-8 border-4 border-t-purple-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* CTA Section - Manual Lazy Loading */}
      {CTASectionComponent ? (
        <CTASectionComponent />
      ) : (
        <div className="h-32 bg-gray-900" />
      )}
    </div>
  );
};