import React, { useState } from 'react';
import { Sparkles, Wind, Mountain, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface LoadingScreensProps {
  onComplete: () => void;
}

const LoadingScreens: React.FC<LoadingScreensProps> = ({ onComplete }) => {
  const [currentScreen, setCurrentScreen] = useState(0);

  const screens = [
    {
      id: 'aether',
      title: 'Aether Reflex',
      subtitle: 'Meditation & Spiritual Practices',
      icon: Sparkles,
      gradient: 'from-purple-400 to-purple-600',
      description: 'Connect with higher consciousness through mindful meditation and spiritual awareness.'
    },
    {
      id: 'air',
      title: 'Air Reflex',
      subtitle: 'Breathing Exercises & Yoga',
      icon: Wind,
      gradient: 'from-blue-400 to-blue-600',
      description: 'Harmonize breath and movement to enhance vitality and mental clarity.'
    },
    {
      id: 'earth',
      title: 'Earth Reflex',
      subtitle: 'Grounding & Physical Practices',
      icon: Mountain,
      gradient: 'from-green-400 to-green-600',
      description: 'Build strength and stability through grounding exercises and physical awareness.'
    }
  ];

  const nextScreen = () => {
    if (currentScreen < screens.length - 1) {
      setCurrentScreen(currentScreen + 1);
    } else {
      onComplete();
    }
  };

  const prevScreen = () => {
    if (currentScreen > 0) {
      setCurrentScreen(currentScreen - 1);
    }
  };

  const goToScreen = (index: number) => {
    setCurrentScreen(index);
  };

  return (
    <div className="min-h-screen bg-gray-100 relative overflow-hidden">
      {/* Sliding Screens Container */}
      <div 
        className="flex h-screen transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentScreen * 100}%)` }}
      >
        {screens.map((screen, index) => (
          <div
            key={screen.id}
            className={`min-w-full h-full bg-gradient-to-br ${screen.gradient} flex items-center justify-center p-8`}
          >
            <div className="text-center text-white max-w-2xl">
              {/* Icon */}
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/30">
                <screen.icon size={48} className="text-white" />
              </div>

              {/* Content */}
              <h1 className="text-5xl font-bold mb-4">{screen.title}</h1>
              <h2 className="text-xl font-medium mb-6 text-white/90">{screen.subtitle}</h2>
              <p className="text-lg text-white/80 leading-relaxed max-w-lg mx-auto">
                {screen.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-6">
        {/* Previous Button */}
        <button
          onClick={prevScreen}
          disabled={currentScreen === 0}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white border border-white/30 hover:bg-white/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Screen Indicators */}
        <div className="flex space-x-3">
          {screens.map((_, index) => (
            <button
              key={index}
              onClick={() => goToScreen(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentScreen 
                  ? 'bg-white scale-125' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        {/* Next/Complete Button */}
        <button
          onClick={nextScreen}
          className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-white border border-white/30 hover:bg-white/30 transition-all font-medium"
        >
          {currentScreen === screens.length - 1 ? (
            <>
              <span>Get Started</span>
              <ArrowRight size={20} />
            </>
          ) : (
            <>
              <span>Next</span>
              <ChevronRight size={20} />
            </>
          )}
        </button>
      </div>

      {/* Skip Button */}
      <button
        onClick={onComplete}
        className="absolute top-8 right-8 text-white/70 hover:text-white font-medium transition-colors"
      >
        Skip Introduction
      </button>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/20">
        <div 
          className="h-full bg-white transition-all duration-500"
          style={{ width: `${((currentScreen + 1) / screens.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default LoadingScreens;