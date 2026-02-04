import React from 'react';
import { Briefcase, TrendingUp, FileText, Award } from 'lucide-react';

const Career: React.FC = () => {
    return (
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Career Hub</h1>
                <p className="text-gray-400 mt-2">Career path visualization and professional development</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-green-500 rounded-lg">
                            <TrendingUp size={24} className="text-black" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Career Path</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-4 bg-black rounded-lg border border-gray-800">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <div>
                                <p className="font-semibold text-white">IEEE Member</p>
                                <p className="text-sm text-gray-500">Current Position</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-black rounded-lg border border-gray-800 opacity-60">
                            <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                            <div>
                                <p className="font-semibold text-white">Core Member</p>
                                <p className="text-sm text-gray-500">Next Milestone</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-black rounded-lg border border-gray-800 opacity-40">
                            <div className="w-3 h-3 bg-gray-700 rounded-full"></div>
                            <div>
                                <p className="font-semibold text-white">Executive Member</p>
                                <p className="text-sm text-gray-500">Future Goal</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-white rounded-lg">
                            <FileText size={24} className="text-black" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Resume Generator</h3>
                    </div>
                    <p className="text-gray-400 mb-6">Generate a professional resume highlighting your IEEE contributions and achievements.</p>
                    <button className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                        Generate Resume
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Career;
