
import React from 'react';
import { 
  Flame, 
  Target, 
  Clock, 
  TrendingUp,
  Award,
  BookOpen,
  Plus,
  CheckCircle2
} from 'lucide-react';
import GISCard from '../components/GISCard';
import SkillRadar from '../components/SkillRadar';
import { MOCK_USER, MOCK_GOALS, MOCK_SKILLS, MOCK_CONTRIBUTIONS } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-gray-900 to-black rounded-xl p-6 border border-gray-800">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Hello, {MOCK_USER.name}! 👋</h1>
        <p className="text-gray-400 mt-2">Track your progress and achieve your goals</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* GIS Score */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-5 border border-gray-800 hover:border-gray-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-400">GIS Score</span>
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <Award className="text-black" size={20} />
            </div>
          </div>
          <p className="text-4xl font-bold text-white">{MOCK_USER.gisScore}</p>
          <p className="text-xs text-gray-500 mt-2">Your overall score</p>
        </div>

        {/* Streak */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-5 border border-gray-800 hover:border-gray-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-400">Streak</span>
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Flame className="text-black" size={20} />
            </div>
          </div>
          <p className="text-4xl font-bold text-white">{MOCK_USER.streak}</p>
          <p className="text-xs text-gray-500 mt-2">Days in a row</p>
        </div>

        {/* Total Points */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-5 border border-gray-800 hover:border-gray-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-400">Total Points</span>
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-black" size={20} />
            </div>
          </div>
          <p className="text-4xl font-bold text-white">{MOCK_USER.points.contribution + MOCK_USER.points.learning + MOCK_USER.points.consistency}</p>
          <p className="text-xs text-gray-500 mt-2">Points earned</p>
        </div>

        {/* Pending Approvals */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-5 border border-gray-800 hover:border-gray-700 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-400">Pending</span>
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Clock className="text-black" size={20} />
            </div>
          </div>
          <p className="text-4xl font-bold text-white">2</p>
          <p className="text-xs text-gray-500 mt-2">Awaiting approval</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Skills */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <BookOpen size={20} className="text-green-500" />
              Your Skills
            </h2>
            <SkillRadar data={MOCK_SKILLS} />
          </div>

          {/* Recent Activity */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
              <button className="text-sm text-green-500 hover:text-green-400 font-medium">View All</button>
            </div>
            <div className="space-y-3">
              {MOCK_CONTRIBUTIONS.map(c => (
                <div key={c.id} className="flex items-center justify-between p-4 bg-black rounded-lg border border-gray-800 hover:border-gray-700 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                      <Clock size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-white text-sm">{c.type}</p>
                      <p className="text-xs text-gray-500">{c.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-white">+{c.points}</p>
                    <span className={`text-xs font-medium px-2 py-1 rounded ${c.status === 'Verified' ? 'bg-green-500 text-black' : 'bg-orange-500 text-black'}`}>
                      {c.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Goals */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Target size={20} className="text-green-500" />
                My Goals
              </h2>
            </div>
            <div className="space-y-4">
              {MOCK_GOALS.map(goal => (
                <div key={goal.id} className="p-3 bg-black rounded-lg border border-gray-800">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-sm font-medium text-white">{goal.title}</p>
                    <span className="text-xs text-gray-500 bg-gray-900 px-2 py-1 rounded">{goal.category}</span>
                  </div>
                  <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden mb-2">
                    <div className="bg-green-500 h-full transition-all" style={{ width: `${goal.progress}%` }}></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-gray-500">Due: {goal.deadline}</p>
                    <p className="text-xs font-semibold text-green-500">{goal.progress}%</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-3 bg-white hover:bg-gray-200 text-black rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2">
              <Plus size={18} />
              Add New Goal
            </button>
          </div>

          {/* Quick Action */}
          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white border border-green-500">
            <h3 className="font-semibold text-lg mb-2">Log Your Progress</h3>
            <p className="text-green-100 text-sm mb-4">
              Keep your streak going! Log today's activities and earn points.
            </p>
            <button className="w-full bg-white text-green-700 hover:bg-gray-100 py-3 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2">
              <CheckCircle2 size={18} />
              Log Activity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
