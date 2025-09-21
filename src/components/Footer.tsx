import React from 'react';
import { Heart, Github, Twitter, Linkedin, Mail, Coffee } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="text-center py-8 px-4 mt-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h3 className="text-white font-semibold text-lg mb-2">Love this project?</h3>
          <p className="text-white/80 text-sm">
            Help us grow by sharing with friends and following our journey!
          </p>
        </div>
        
        <div className="flex justify-center gap-6 mb-4">
          <a
            href="#"
            className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-200 transform hover:scale-110"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6 text-white" />
          </a>
          <a
            href="#"
            className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-200 transform hover:scale-110"
            aria-label="Twitter"
          >
            <Twitter className="w-6 h-6 text-white" />
          </a>
          <a
            href="#"
            className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-200 transform hover:scale-110"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6 text-white" />
          </a>
          <a
            href="#"
            className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-200 transform hover:scale-110"
            aria-label="Email"
          >
            <Mail className="w-6 h-6 text-white" />
          </a>
        </div>
        
        <div className="mb-4 p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Coffee className="w-5 h-5 text-amber-300" />
            <span className="text-white font-medium">Support the Project</span>
          </div>
          <p className="text-white/80 text-sm">
            Enjoying the challenges? Consider buying us a coffee to keep the creativity flowing!
          </p>
        </div>
        
        <div className="flex items-center justify-center gap-2 text-white/90">
          <span>Created with</span>
          <Heart className="w-5 h-5 text-red-400 animate-pulse" />
          <span>by AI</span>
        </div>
        <p className="text-white/70 mt-2">
          Challenge yourself, grow every day!
        </p>
        <p className="text-white/60 text-xs mt-2">
          © 2024 Random Challenge Generator. Made with passion for personal growth.
        </p>
      </div>
    </footer>
  );
};