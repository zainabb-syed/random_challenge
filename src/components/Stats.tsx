import React from 'react';
import { Trophy, Target, Calendar, TrendingUp } from 'lucide-react';
import type { Category, Challenge } from '../App';

interface StatsProps {
  completedChallenges: Challenge[];
  selectedCategory: Category;
}

export const Stats: React.FC<StatsProps> = ({ completedChallenges, selectedCategory }) => {
  const totalCompleted = completedChallenges.length;
  const categoryCompleted = completedChallenges.filter(c => c.category === selectedCategory).length;
  const todayCompleted = completedChallenges.filter(c => {
    const today = new Date().toDateString();
    const challengeDate = new Date(c.timestamp).toDateString();
    return today === challengeDate;
  }).length;
  const streak = calculateStreak(completedChallenges);

  return (
    <div className="mb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/30">
          <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
          <div className="text-2xl font-bold text-white">{totalCompleted}</div>
          <div className="text-white/80 text-sm">Total Completed</div>
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/30">
          <Target className="w-8 h-8 mx-auto mb-2 text-green-300" />
          <div className="text-2xl font-bold text-white">{categoryCompleted}</div>
          <div className="text-white/80 text-sm capitalize">{selectedCategory} Done</div>
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/30">
          <Calendar className="w-8 h-8 mx-auto mb-2 text-blue-300" />
          <div className="text-2xl font-bold text-white">{todayCompleted}</div>
          <div className="text-white/80 text-sm">Today's Count</div>
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/30">
          <TrendingUp className="w-8 h-8 mx-auto mb-2 text-purple-300" />
          <div className="text-2xl font-bold text-white">{streak}</div>
          <div className="text-white/80 text-sm">Day Streak</div>
        </div>
      </div>
    </div>
  );
};

function calculateStreak(challenges: Challenge[]): number {
  if (challenges.length === 0) return 0;
  
  const sortedDates = challenges
    .map(c => new Date(c.timestamp).toDateString())
    .filter((date, index, arr) => arr.indexOf(date) === index)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  
  let streak = 0;
  const today = new Date().toDateString();
  let currentDate = new Date();
  
  for (const dateStr of sortedDates) {
    const checkDate = currentDate.toDateString();
    if (dateStr === checkDate) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
}