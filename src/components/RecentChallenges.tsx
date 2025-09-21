import React from 'react';
import { Clock, RotateCcw } from 'lucide-react';
import type { Challenge } from '../App';

interface RecentChallengesProps {
  recentChallenges: Challenge[];
  onSelectChallenge: (challenge: Challenge) => void;
}

const categoryColors = {
  coding: 'from-blue-500 to-cyan-500',
  drawing: 'from-pink-500 to-rose-500',
  writing: 'from-green-500 to-emerald-500',
  fitness: 'from-orange-500 to-amber-500',
  fun: 'from-purple-500 to-violet-500',
};

const difficultyColors = {
  easy: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  hard: 'bg-red-100 text-red-800',
};

export const RecentChallenges: React.FC<RecentChallengesProps> = ({
  recentChallenges,
  onSelectChallenge,
}) => {
  if (recentChallenges.length === 0) return null;

  return (
    <div className="mt-12 max-w-4xl mx-auto">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <Clock className="w-6 h-6 text-gray-600" />
          <h3 className="text-2xl font-bold text-gray-800">Recent Challenges</h3>
        </div>
        
        <div className="space-y-4 max-h-80 overflow-y-auto">
          {recentChallenges.slice(0, 5).map((challenge, index) => (
            <div
              key={index}
              className="group p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-200 cursor-pointer"
              onClick={() => onSelectChallenge(challenge)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${categoryColors[challenge.category]} text-white`}>
                      {challenge.category.charAt(0).toUpperCase() + challenge.category.slice(1)}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[challenge.difficulty]}`}>
                      {challenge.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {challenge.text}
                  </p>
                  <p className="text-gray-500 text-xs mt-2">
                    {new Date(challenge.timestamp).toLocaleDateString()} at {new Date(challenge.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 hover:bg-white rounded-lg">
                  <RotateCcw className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};