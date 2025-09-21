import React, { useState } from 'react';
import { Header } from './components/Header';
import { CategorySelector } from './components/CategorySelector';
import { ChallengeDisplay } from './components/ChallengeDisplay';
import { Stats } from './components/Stats';
import { RecentChallenges } from './components/RecentChallenges';
import { Footer } from './components/Footer';

export type Category = 'coding' | 'drawing' | 'writing' | 'fitness' | 'fun';

export interface Challenge {
  text: string;
  category: Category;
  timestamp: number;
  difficulty: 'easy' | 'medium' | 'hard';
}
function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('coding');
  const [currentChallenge, setCurrentChallenge] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState<Challenge[]>([]);
  const [recentChallenges, setRecentChallenges] = useState<Challenge[]>([]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
      <div className="min-h-screen backdrop-blur-sm bg-white/10">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          <Stats 
            completedChallenges={completedChallenges}
            selectedCategory={selectedCategory}
          />
          <CategorySelector
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          <ChallengeDisplay
            selectedCategory={selectedCategory}
            currentChallenge={currentChallenge}
            setCurrentChallenge={setCurrentChallenge}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
            completedChallenges={completedChallenges}
            setCompletedChallenges={setCompletedChallenges}
            recentChallenges={recentChallenges}
            setRecentChallenges={setRecentChallenges}
          />
          <RecentChallenges 
            recentChallenges={recentChallenges}
            onSelectChallenge={(challenge) => {
              setSelectedCategory(challenge.category);
              setCurrentChallenge(challenge.text);
            }}
          />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;