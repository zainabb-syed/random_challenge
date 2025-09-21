import React from 'react';
import { Shuffle, Copy, Share2, CheckCircle, Star, Timer, Zap } from 'lucide-react';
import { challenges } from '../data/challenges';
import type { Category, Challenge } from '../App';

interface ChallengeDisplayProps {
  selectedCategory: Category;
  currentChallenge: string;
  setCurrentChallenge: (challenge: string) => void;
  isGenerating: boolean;
  setIsGenerating: (generating: boolean) => void;
  completedChallenges: Challenge[];
  setCompletedChallenges: (challenges: Challenge[]) => void;
  recentChallenges: Challenge[];
  setRecentChallenges: (challenges: Challenge[]) => void;
}

export const ChallengeDisplay: React.FC<ChallengeDisplayProps> = ({
  selectedCategory,
  currentChallenge,
  setCurrentChallenge,
  isGenerating,
  setIsGenerating,
  completedChallenges,
  setCompletedChallenges,
  recentChallenges,
  setRecentChallenges,
}) => {
  const [copied, setCopied] = React.useState(false);
  const [currentDifficulty, setCurrentDifficulty] = React.useState<'easy' | 'medium' | 'hard'>('medium');
  const [showConfetti, setShowConfetti] = React.useState(false);

  const generateChallenge = () => {
    setIsGenerating(true);
    
    // Add a small delay for animation effect
    setTimeout(() => {
      const categoryChallengess = challenges[selectedCategory];
      const randomIndex = Math.floor(Math.random() * categoryChallengess.length);
      const newChallenge = categoryChallengess[randomIndex];
      setCurrentChallenge(newChallenge);
      
      // Set random difficulty
      const difficulties: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];
      const randomDifficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
      setCurrentDifficulty(randomDifficulty);
      
      // Add to recent challenges
      const challenge: Challenge = {
        text: newChallenge,
        category: selectedCategory,
        timestamp: Date.now(),
        difficulty: randomDifficulty,
      };
      setRecentChallenges([challenge, ...recentChallenges.slice(0, 9)]);
      
      setIsGenerating(false);
    }, 800);
  };

  const markAsCompleted = () => {
    if (currentChallenge) {
      const challenge: Challenge = {
        text: currentChallenge,
        category: selectedCategory,
        timestamp: Date.now(),
        difficulty: currentDifficulty,
      };
      setCompletedChallenges([...completedChallenges, challenge]);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };
  const copyToClipboard = async () => {
    if (currentChallenge) {
      try {
        await navigator.clipboard.writeText(currentChallenge);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    }
  };

  const shareChallenge = async () => {
    if (navigator.share && currentChallenge) {
      try {
        await navigator.share({
          title: 'My Random Challenge',
          text: currentChallenge,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };
  const getDifficultyColor = (difficulty: 'easy' | 'medium' | 'hard') => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
    }
  };

  const getDifficultyIcon = (difficulty: 'easy' | 'medium' | 'hard') => {
    switch (difficulty) {
      case 'easy': return <Star className="w-4 h-4" />;
      case 'medium': return <Timer className="w-4 h-4" />;
      case 'hard': return <Zap className="w-4 h-4" />;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute inset-0 animate-pulse">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random()}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}
      
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8">
        <button
          onClick={generateChallenge}
          disabled={isGenerating}
          className={`
            w-full py-4 px-8 rounded-2xl font-bold text-lg transition-all duration-300
            ${isGenerating
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transform hover:scale-105'
            }
            text-white shadow-lg hover:shadow-xl flex items-center justify-center gap-3
          `}
        >
          <Shuffle className={`w-6 h-6 ${isGenerating ? 'animate-spin' : ''}`} />
          {isGenerating ? 'Generating...' : 'Generate Random Challenge'}
        </button>

        {currentChallenge && (
          <div className="mt-8 animate-fadeIn">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border-2 border-gray-200">
              <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Your {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Challenge
              </h3>
                <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(currentDifficulty)}`}>
                  {getDifficultyIcon(currentDifficulty)}
                  {currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1)}
                </div>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed text-center font-medium">
                {currentChallenge}
              </p>
              
              <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">💡 Tips for Success:</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Break the challenge into smaller steps</li>
                  <li>• Set a timer to stay focused</li>
                  <li>• Don't worry about perfection - just start!</li>
                  <li>• Share your progress with others for motivation</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6 justify-center">
              <button
                onClick={markAsCompleted}
                className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <CheckCircle className="w-5 h-5" />
                Mark Complete
              </button>
              
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              
              {navigator.share && (
                <button
                  onClick={shareChallenge}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              )}
            </div>
          </div>
        )}

        {!currentChallenge && (
          <div className="mt-8 text-center">
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full">
                <Zap className="w-5 h-5 text-purple-600" />
                <span className="text-purple-800 font-medium">Ready for a challenge?</span>
              </div>
            </div>
            <p className="text-gray-600 text-lg">
              Click the button above to generate your first challenge!
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Each challenge comes with a difficulty level and helpful tips
            </p>
          </div>
        )}
      </div>
    </div>
  );
};