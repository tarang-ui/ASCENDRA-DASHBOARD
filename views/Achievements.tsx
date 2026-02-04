import React from 'react';
import { Trophy, Award, Star, Flame, Target, Zap } from 'lucide-react';
import { MOCK_ACHIEVEMENTS } from '../constants';

const Achievements: React.FC = () => {
    const unlockedAchievements = MOCK_ACHIEVEMENTS.filter(a => a.unlocked);
    const lockedAchievements = MOCK_ACHIEVEMENTS.filter(a => !a.unlocked);

    return (
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Milestones</h1>
                <p className="text-gray-400 mt-2">Your journey of growth and achievements</p>
            </div>

            {/* Current Level & Progress */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 md:p-8 text-white border border-green-500">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Current Level</h2>
                        <p className="text-green-100">Builder Phase - Level 4</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-green-100">XP to Next Level</p>
                        <p className="text-3xl font-bold">450 / 1000</p>
                    </div>
                </div>
                <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden">
                    <div className="bg-white h-full transition-all duration-1000" style={{ width: '45%' }}></div>
                </div>
            </div>

            {/* Achievement Categories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800 text-center">
                    <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Flame size={32} className="text-black" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">Consistency</h3>
                    <p className="text-2xl font-bold text-white">12</p>
                    <p className="text-sm text-gray-500">Day Streak</p>
                </div>

                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800 text-center">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target size={32} className="text-black" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">Goals Completed</h3>
                    <p className="text-2xl font-bold text-white">8</p>
                    <p className="text-sm text-gray-500">This Quarter</p>
                </div>

                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800 text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                        <Zap size={32} className="text-black" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">Total Points</h3>
                    <p className="text-2xl font-bold text-white">1,247</p>
                    <p className="text-sm text-gray-500">All Time</p>
                </div>
            </div>

            {/* Unlocked Achievements */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-white">Unlocked Achievements</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {unlockedAchievements.map((achievement) => (
                        <div key={achievement.id} className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800 relative overflow-hidden">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl">{achievement.icon}</span>
                                </div>
                                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                    <Star size={14} className="text-black" />
                                </div>
                            </div>
                            <h3 className="font-semibold text-white mb-2">{achievement.name}</h3>
                            <p className="text-sm text-gray-400">{achievement.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Locked Achievements */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-white">Locked Achievements</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {lockedAchievements.map((achievement) => (
                        <div key={achievement.id} className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800 relative overflow-hidden opacity-40">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl text-gray-600">{achievement.icon}</span>
                                </div>
                                <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center">
                                    <Star size={14} className="text-gray-500" />
                                </div>
                            </div>
                            <h3 className="font-semibold text-gray-400 mb-2">{achievement.name}</h3>
                            <p className="text-sm text-gray-600">{achievement.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Narrative Progression */}
            <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 md:p-8 text-white border border-green-500">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-6">Narrative Progression</h2>
                    <div className="flex items-center justify-center gap-4 md:gap-8 mb-6 overflow-x-auto">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-2">
                                <span className="text-2xl">🌱</span>
                            </div>
                            <p className="text-sm font-semibold">Explorer</p>
                            <p className="text-xs text-green-200">Completed</p>
                        </div>
                        <div className="w-8 h-0.5 bg-white/50"></div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-2">
                                <span className="text-2xl">🔨</span>
                            </div>
                            <p className="text-sm font-semibold">Builder</p>
                            <p className="text-xs text-green-200">Current</p>
                        </div>
                        <div className="w-8 h-0.5 bg-white/30"></div>
                        <div className="text-center opacity-50">
                            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-2">
                                <span className="text-2xl">🤝</span>
                            </div>
                            <p className="text-sm font-semibold">Contributor</p>
                            <p className="text-xs text-green-300">Next</p>
                        </div>
                        <div className="w-8 h-0.5 bg-white/20"></div>
                        <div className="text-center opacity-30">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-2">
                                <span className="text-2xl">👑</span>
                            </div>
                            <p className="text-sm font-semibold">Leader</p>
                            <p className="text-xs text-green-400">Future</p>
                        </div>
                    </div>
                    <p className="text-green-100 text-sm max-w-md mx-auto">
                        Each stage unlocks new themes, challenges, and privileges. Keep building your legacy!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Achievements;
