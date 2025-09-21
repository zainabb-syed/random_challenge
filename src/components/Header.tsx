import React from 'react';
import { Sparkles, Target, Users } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="text-center py-12 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-300 rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-20 w-16 h-16 bg-pink-300 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-blue-300 rounded-full animate-ping"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-purple-300 rounded-full animate-pulse"></div>
      </div>
      
      <div className="inline-flex items-center gap-3 mb-4">
        <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
          Random Challenge Generator
        </h1>
        <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
      </div>
      <p className="text-xl md:text-2xl text-white/90 font-medium drop-shadow-md">
        Get a fun challenge every day!
      </p>
      
      <div className="mt-8 flex flex-wrap justify-center gap-6 text-white/80">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5" />
          <span className="text-sm font-medium">Daily Growth</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          <span className="text-sm font-medium">Join Thousands</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-medium">75+ Challenges</span>
        </div>
      </div>
    </header>
  );
};