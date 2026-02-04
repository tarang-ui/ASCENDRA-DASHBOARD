
import React from 'react';
import { Info, Zap } from 'lucide-react';

interface GISCardProps {
  score: number;
}

const GISCard: React.FC<GISCardProps> = ({ score }) => {
  const getLevel = (s: number) => {
    if (s > 90) return { label: 'Exceptional', color: 'text-green-500', bg: 'bg-green-500' };
    if (s > 75) return { label: 'High Potential', color: 'text-white', bg: 'bg-white' };
    return { label: 'Steady Growth', color: 'text-orange-500', bg: 'bg-orange-500' };
  };

  const status = getLevel(score);

  return (
    <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-5 border border-gray-800 hover:border-gray-700 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-gray-400 text-xs font-semibold mb-1">Growth Intel Score</h3>
          <p className="text-2xl font-bold text-white">GIS {score}</p>
        </div>
        <div className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors cursor-help">
          <Info size={18} />
        </div>
      </div>

      <div className="relative h-3 w-full bg-gray-800 rounded-full overflow-hidden mb-4">
        <div 
          className={`absolute top-0 left-0 h-full ${status.bg} rounded-full transition-all duration-1000`}
          style={{ width: `${score}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className={`px-3 py-1 rounded-full bg-gray-800 ${status.color} text-xs font-semibold`}>
          {status.label}
        </div>
        <div className="flex items-center gap-1 text-gray-500 text-xs">
          <Zap size={14} className="text-orange-500" />
          <span>+4.2%</span>
        </div>
      </div>
    </div>
  );
};

export default GISCard;
