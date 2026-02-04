import React, { useState } from 'react';
import { Target, Plus, Calendar, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import { Goal } from '../types';

const Goals: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const goals: Goal[] = [
    { id: 'g1', title: 'Complete Python Certification', category: 'Short-term', progress: 75, deadline: '2024-02-15' },
    { id: 'g2', title: 'Lead IEEE Workshop', category: 'Mid-term', progress: 40, deadline: '2024-03-20' },
    { id: 'g3', title: 'Publish Research Paper', category: 'Long-term', progress: 20, deadline: '2024-06-01' },
    { id: 'g4', title: 'Daily Coding Practice', category: 'Short-term', progress: 90, deadline: '2024-01-31' },
  ];

  const filteredGoals = activeCategory === 'all' ? goals : goals.filter(g => g.category === activeCategory);

  const categories = ['all', 'Short-term', 'Mid-term', 'Long-term'];

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Goal Planner</h1>
          <p className="text-gray-400 mt-2">Set, track, and achieve your growth objectives</p>
        </div>
        <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold text-sm hover:bg-gray-200 transition-all flex items-center gap-2">
          <Plus size={16} />
          Create New Goal
        </button>
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-2 border border-gray-800">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-1 min-w-[120px] py-3 px-4 rounded-lg font-semibold text-sm transition-all ${
                activeCategory === cat ? 'bg-white text-black' : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              {cat === 'all' ? 'All Goals' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGoals.map((goal) => (
          <div key={goal.id} className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-green-500 rounded-lg">
                <Target size={24} className="text-black" />
              </div>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                goal.category === 'Short-term' ? 'bg-green-500 text-black' :
                goal.category === 'Mid-term' ? 'bg-white text-black' :
                'bg-orange-500 text-black'
              }`}>
                {goal.category}
              </span>
            </div>
            <h3 className="font-semibold text-white mb-2">{goal.title}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
              <Calendar size={16} />
              <span>Due: {goal.deadline}</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-400">Progress</span>
                <span className="text-sm font-semibold text-green-500">{goal.progress}%</span>
              </div>
              <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full transition-all duration-1000" style={{ width: `${goal.progress}%` }}></div>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-xs py-2 rounded-lg transition-colors">
                Update Progress
              </button>
              <button className="flex-1 bg-white hover:bg-gray-200 text-black font-semibold text-xs py-2 rounded-lg transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 md:p-8 text-white border border-green-500">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Daily Planning</h3>
            <p className="text-green-100">Auto-generated schedule based on your active goals</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-green-100">Today's Tasks</p>
            <p className="text-3xl font-bold">5/7</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 size={16} className="text-green-300" />
              <span className="text-sm font-semibold">Completed</span>
            </div>
            <p className="text-2xl font-bold">3</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} className="text-orange-300" />
              <span className="text-sm font-semibold">Pending</span>
            </div>
            <p className="text-2xl font-bold">2</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-white" />
              <span className="text-sm font-semibold">Streak</span>
            </div>
            <p className="text-2xl font-bold">12 days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Goals;
