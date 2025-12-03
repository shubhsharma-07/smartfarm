'use client'
import React, { useState, useEffect } from 'react';

interface EcoAction {
  id: number;
  name: string;
  description: string;
  points: number;
  category: string;
  icon: string;
  completed: boolean;
  completedAt?: string;
  streak: number;
}

interface Badge {
  id: number;
  name: string;
  description: string;
  icon: string;
  pointsRequired: number;
  unlocked: boolean;
  unlockedAt?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface User {
  id: number;
  name: string;
  avatar: string;
  level: number;
  points: number;
  streak: number;
  badges: number;
  rank: number;
}

interface Challenge {
  id: number;
  title: string;
  description: string;
  points: number;
  duration: number; // days
  progress: number;
  target: number;
  completed: boolean;
  expiresAt: string;
}

export default function GamificationPage() {
  const [user, setUser] = useState<User>({
    id: 1,
    name: 'Farmer John',
    avatar: '/placeholder-user.jpg',
    level: 5,
    points: 1250,
    streak: 7,
    badges: 8,
    rank: 3
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [ecoActions, setEcoActions] = useState<EcoAction[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [leaderboard, setLeaderboard] = useState<User[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [showActionModal, setShowActionModal] = useState(false);
  const [selectedAction, setSelectedAction] = useState<EcoAction | null>(null);

  useEffect(() => {
    fetchGamificationData();
  }, []);

  const fetchGamificationData = async () => {
    try {
      const res = await fetch('/api/gamification');
      const data = await res.json();
      setEcoActions(data.ecoActions || []);
      setBadges(data.badges || []);
      setLeaderboard(data.leaderboard || []);
      setChallenges(data.challenges || []);
    } catch (error) {
      console.error('Failed to fetch gamification data:', error);
    }
  };

  const handleCompleteAction = (actionId: number) => {
    const action = ecoActions.find(a => a.id === actionId);
    if (!action || action.completed) return;

    const updatedActions = ecoActions.map(a => 
      a.id === actionId 
        ? { ...a, completed: true, completedAt: new Date().toISOString(), streak: a.streak + 1 }
        : a
    );

    setEcoActions(updatedActions);
    
    // Update user points and level
    const newPoints = user.points + action.points;
    const newLevel = Math.floor(newPoints / 200) + 1;
    const newStreak = user.streak + 1;
    
    setUser(prev => ({
      ...prev,
      points: newPoints,
      level: newLevel,
      streak: newStreak
    }));

    // Check for new badges
    checkForNewBadges(newPoints);
  };

  const checkForNewBadges = (totalPoints: number) => {
    const newBadges = badges.map(badge => {
      if (!badge.unlocked && totalPoints >= badge.pointsRequired) {
        return { ...badge, unlocked: true, unlockedAt: new Date().toISOString() };
      }
      return badge;
    });
    
    const newlyUnlocked = newBadges.filter(b => b.unlocked && !badges.find(ob => ob.id === b.id && ob.unlocked));
    if (newlyUnlocked.length > 0) {
      setBadges(newBadges);
      // Could show a notification here
    }
  };

  const getLevelProgress = () => {
    const pointsInCurrentLevel = user.points % 200;
    return (pointsInCurrentLevel / 200) * 100;
  };

  const getStreakEmoji = (streak: number) => {
    if (streak >= 30) return '🔥';
    if (streak >= 14) return '⚡';
    if (streak >= 7) return '🌟';
    if (streak >= 3) return '✨';
    return '🌱';
  };

  const getBadgeRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'epic': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'rare': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const categories = ['All', 'Water Conservation', 'Soil Health', 'Biodiversity', 'Energy', 'Waste Reduction'];

  const filteredActions = ecoActions.filter(action => 
    selectedAction?.category === 'All' || action.category === selectedAction?.category
  );

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">🏆 Sustainability Gamification</h1>
      <p className="text-gray-600 mb-8">Track your eco-actions, earn points, unlock badges, and compete with fellow farmers!</p>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'dashboard' 
              ? 'bg-white text-green-700 shadow-sm' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('actions')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'actions' 
              ? 'bg-white text-green-700 shadow-sm' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Eco-Actions
        </button>
        <button
          onClick={() => setActiveTab('badges')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'badges' 
              ? 'bg-white text-green-700 shadow-sm' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Badges
        </button>
        <button
          onClick={() => setActiveTab('challenges')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'challenges' 
              ? 'bg-white text-green-700 shadow-sm' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Challenges
        </button>
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'leaderboard' 
              ? 'bg-white text-green-700 shadow-sm' 
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Leaderboard
        </button>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* User Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-green-700 mb-2">{user.level}</div>
              <div className="text-sm text-gray-500 mb-3">Level</div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${getLevelProgress()}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-2">{user.points % 200}/200 XP to next level</div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-blue-700 mb-2">{user.points}</div>
              <div className="text-sm text-gray-500">Total Points</div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">
                {getStreakEmoji(user.streak)} {user.streak}
              </div>
              <div className="text-sm text-gray-500">Day Streak</div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-purple-700 mb-2">{user.badges}</div>
              <div className="text-sm text-gray-500">Badges Earned</div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {ecoActions
                .filter(action => action.completed)
                .slice(0, 5)
                .map(action => (
                  <div key={action.id} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <span className="text-2xl">{action.icon}</span>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{action.name}</div>
                      <div className="text-sm text-gray-500">{action.category}</div>
                    </div>
                    <div className="text-green-600 font-bold">+{action.points} pts</div>
                  </div>
                ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {ecoActions
                .filter(action => !action.completed)
                .slice(0, 4)
                .map(action => (
                  <button
                    key={action.id}
                    onClick={() => handleCompleteAction(action.id)}
                    className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-400 hover:bg-green-50 transition-colors text-center"
                  >
                    <div className="text-2xl mb-2">{action.icon}</div>
                    <div className="font-medium text-sm">{action.name}</div>
                    <div className="text-xs text-gray-500">+{action.points} pts</div>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Eco-Actions Tab */}
      {activeTab === 'actions' && (
        <div className="space-y-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedAction(category === 'All' ? null : { category } as any)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedAction?.category === category || (!selectedAction && category === 'All')
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActions.map(action => (
              <div key={action.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{action.icon}</span>
                  <div className="text-right">
                    <div className="font-bold text-green-600">+{action.points} pts</div>
                    <div className="text-xs text-gray-500">{action.category}</div>
                  </div>
                </div>
                
                <h3 className="font-bold text-gray-900 mb-2">{action.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{action.description}</p>
                
                {action.completed ? (
                  <div className="flex items-center space-x-2 text-green-600">
                    <span>✅</span>
                    <span className="text-sm">Completed</span>
                    {action.streak > 1 && (
                      <span className="text-xs bg-green-100 px-2 py-1 rounded">
                        {action.streak} day streak
                      </span>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => handleCompleteAction(action.id)}
                    className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
                  >
                    Complete Action
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Badges Tab */}
      {activeTab === 'badges' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {badges.map(badge => (
              <div key={badge.id} className={`bg-white rounded-lg shadow p-6 border-2 ${
                badge.unlocked 
                  ? getBadgeRarityColor(badge.rarity)
                  : 'border-gray-200 opacity-60'
              }`}>
                <div className="text-center">
                  <div className="text-4xl mb-3">{badge.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{badge.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{badge.description}</p>
                  
                  {badge.unlocked ? (
                    <div className="text-green-600 text-sm">
                      ✅ Unlocked {badge.unlockedAt && new Date(badge.unlockedAt).toLocaleDateString()}
                    </div>
                  ) : (
                    <div className="text-gray-500 text-sm">
                      Requires {badge.pointsRequired} points
                    </div>
                  )}
                  
                  <div className={`mt-3 px-2 py-1 rounded-full text-xs font-medium ${
                    badge.unlocked ? getBadgeRarityColor(badge.rarity) : 'bg-gray-100 text-gray-500'
                  }`}>
                    {badge.rarity.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Challenges Tab */}
      {activeTab === 'challenges' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenges.map(challenge => (
              <div key={challenge.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">{challenge.title}</h3>
                  <div className="text-right">
                    <div className="font-bold text-green-600">+{challenge.points} pts</div>
                    <div className="text-xs text-gray-500">
                      {Math.ceil((new Date(challenge.expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days left
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{challenge.description}</p>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{challenge.progress}/{challenge.target}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                {challenge.completed ? (
                  <div className="text-green-600 text-center">✅ Challenge Completed!</div>
                ) : (
                  <div className="text-center">
                    <button className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                      Update Progress
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Leaderboard Tab */}
      {activeTab === 'leaderboard' && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">Top Farmers</h2>
          </div>
          <div className="divide-y">
            {leaderboard.map((player, index) => (
              <div key={player.id} className="p-6 flex items-center space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold">
                  {index + 1}
                </div>
                <img
                  src={player.avatar}
                  alt={player.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{player.name}</h3>
                  <p className="text-sm text-gray-500">Level {player.level} • {player.badges} badges</p>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-green-700">{player.points}</div>
                  <div className="text-sm text-gray-500">points</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
} 