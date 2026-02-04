
import React from 'react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { GrowthMetric } from '../types';

interface SkillRadarProps {
  data: GrowthMetric[];
}

const SkillRadar: React.FC<SkillRadarProps> = ({ data }) => {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800 h-full min-h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-gray-400 text-xs font-semibold mb-1">Skill Gap Radar</h3>
          <p className="text-lg font-bold text-white">Technical Competencies</p>
        </div>
        <button className="text-xs font-semibold text-green-500 hover:text-green-400">Download Roadmap</button>
      </div>
      
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="#374151" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 600 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Student"
              dataKey="level"
              stroke="#22c55e"
              fill="#22c55e"
              fillOpacity={0.3}
            />
            <Radar
              name="Target"
              dataKey="fullMark"
              stroke="#6b7280"
              fill="#6b7280"
              fillOpacity={0.1}
              strokeDasharray="4 4"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
          <span className="text-xs font-semibold text-gray-400">Current Mastery</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border border-gray-600 border-dashed rounded-sm"></div>
          <span className="text-xs font-semibold text-gray-400">Role Target</span>
        </div>
      </div>
    </div>
  );
};

export default SkillRadar;
