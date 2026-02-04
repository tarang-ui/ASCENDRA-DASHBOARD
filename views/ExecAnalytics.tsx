
import React from 'react';
import { 
  Users, 
  TrendingDown, 
  Activity, 
  Heart,
  ChevronDown,
  Search,
  Filter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const DATA = [
  { name: 'Jan', contribution: 400, engagement: 240 },
  { name: 'Feb', contribution: 300, engagement: 139 },
  { name: 'Mar', contribution: 200, engagement: 980 },
  { name: 'Apr', contribution: 278, engagement: 390 },
  { name: 'May', contribution: 189, engagement: 480 },
  { name: 'Jun', contribution: 239, engagement: 380 },
];

const ExecAnalytics: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Chapter Intelligence</h1>
          <p className="text-gray-400 mt-2">Monitoring member engagement, growth trends, and health</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-gray-900 border border-gray-800 px-4 py-2.5 rounded-lg text-xs font-semibold text-white flex items-center gap-2 hover:bg-gray-800 transition-colors">
            <Filter size={16} />
            Filters
          </button>
          <button className="bg-white text-black px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 hover:bg-gray-200 transition-colors">
            Export Report
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-gray-900 to-black p-5 rounded-xl border border-gray-800">
          <div className="flex justify-between items-center mb-3">
            <p className="text-xs font-semibold text-gray-400">Active Members</p>
            <Users size={16} className="text-green-500" />
          </div>
          <p className="text-3xl font-bold text-white">142</p>
          <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-green-500">
            <span>+12.5%</span>
            <Activity size={12} />
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-black p-5 rounded-xl border border-gray-800">
          <div className="flex justify-between items-center mb-3">
            <p className="text-xs font-semibold text-gray-400">Contribution Density</p>
            <Activity size={16} className="text-white" />
          </div>
          <p className="text-3xl font-bold text-white">8.4 hrs/wk</p>
          <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-green-500">
            <span>+4.2%</span>
            <Activity size={12} />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-900 to-red-950 p-5 rounded-xl border border-red-800">
          <div className="flex justify-between items-center mb-3">
            <p className="text-xs font-semibold text-red-400">Risk Indicators</p>
            <TrendingDown size={16} className="text-red-500" />
          </div>
          <p className="text-3xl font-bold text-white">4 Low Eng.</p>
          <div className="mt-2 text-xs font-semibold text-red-400">
            Action required: 4 Members
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-black p-5 rounded-xl border border-gray-800">
          <div className="flex justify-between items-center mb-3">
            <p className="text-xs font-semibold text-gray-400">Community Pulse</p>
            <Heart size={16} className="text-green-500" />
          </div>
          <p className="text-3xl font-bold text-white">92%</p>
          <div className="mt-2 text-xs font-semibold text-green-500">
            High Satisfaction
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-gray-800">
          <h3 className="text-lg font-semibold text-white mb-6">Chapter Contribution Trends</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA}>
                <defs>
                  <linearGradient id="colorContribution" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#1f2937', color: '#fff' }}
                />
                <Area type="monotone" dataKey="contribution" stroke="#22c55e" fillOpacity={1} fill="url(#colorContribution)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-gray-800">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Verification Queue</h3>
            <div className="flex items-center gap-2 bg-black px-3 py-1.5 rounded-lg border border-gray-800">
               <Search size={14} className="text-gray-500" />
               <input type="text" placeholder="Search members..." className="bg-transparent border-none outline-none text-xs w-32 text-white placeholder-gray-600" />
            </div>
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center justify-between p-4 border border-gray-800 rounded-lg hover:bg-black transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-800">
                    <img src={`https://picsum.photos/seed/user${i}/100`} alt="Member" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Member Name {i}</p>
                    <p className="text-xs text-gray-500">Pending: Technical Project Submission</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="bg-green-600 text-black px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-green-500">Approve</button>
                  <button className="bg-gray-800 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-gray-700">View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecAnalytics;
