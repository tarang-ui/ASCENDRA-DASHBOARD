import React, { useState } from 'react';
import { BookOpen, Code, Trophy, Plus, CheckCircle, Clock } from 'lucide-react';
import { SkillLevel } from '../types';

const Growth: React.FC = () => {
    const [activeTab, setActiveTab] = useState('academic');

    const academicData = [
        { subject: 'Circuit Design', level: SkillLevel.ADVANCED, semester: 'Fall 2023', verified: true },
        { subject: 'Embedded C', level: SkillLevel.INTERMEDIATE, semester: 'Spring 2024', verified: false },
        { subject: 'Python', level: SkillLevel.INTERMEDIATE, semester: 'Fall 2023', verified: true },
    ];

    const technicalData = [
        { type: 'Project', name: 'IoT Smart Home System', status: 'Completed', verified: true },
        { type: 'Course', name: 'Machine Learning with TensorFlow', status: 'In Progress', verified: false },
        { type: 'Hackathon', name: 'IEEE Innovation Challenge', status: 'Submitted', verified: false },
    ];

    const renderAcademicGrowth = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Academic Growth</h3>
                <button className="bg-white text-black px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 hover:bg-gray-200 transition-colors">
                    <Plus size={16} />
                    Add Subject
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {academicData.map((item, index) => (
                    <div key={index} className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-green-500 rounded-lg">
                                <BookOpen size={24} className="text-black" />
                            </div>
                            {item.verified ? (
                                <CheckCircle size={20} className="text-green-500" />
                            ) : (
                                <Clock size={20} className="text-orange-500" />
                            )}
                        </div>
                        <h4 className="font-semibold text-white mb-2">{item.subject}</h4>
                        <p className="text-sm text-gray-400 mb-2">{item.semester}</p>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${item.level === SkillLevel.ADVANCED ? 'bg-green-500 text-black' :
                                item.level === SkillLevel.INTERMEDIATE ? 'bg-white text-black' :
                                    'bg-gray-700 text-white'
                            }`}>
                            {item.level}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderTechnicalGrowth = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Personal & Technical Growth</h3>
                <button className="bg-white text-black px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 hover:bg-gray-200 transition-colors">
                    <Plus size={16} />
                    Add Entry
                </button>
            </div>
            <div className="space-y-4">
                {technicalData.map((item, index) => (
                    <div key={index} className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-gray-800">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-white rounded-lg">
                                <Code size={24} className="text-black" />
                            </div>
                            <div className="text-right">
                                {item.verified ? (
                                    <CheckCircle size={20} className="text-green-500" />
                                ) : (
                                    <Clock size={20} className="text-orange-500" />
                                )}
                                <p className="text-xs text-gray-400 mt-1">{item.status}</p>
                            </div>
                        </div>
                        <h4 className="font-semibold text-white mb-2">{item.name}</h4>
                        <p className="text-sm text-gray-400">{item.type}</p>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Growth Journey</h1>
                <p className="text-gray-400 mt-2">Track your academic and technical development</p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-2 border border-gray-800">
                <div className="flex">
                    <button
                        onClick={() => setActiveTab('academic')}
                        className={`flex-1 py-3 px-6 rounded-lg font-semibold text-sm transition-all ${activeTab === 'academic' ? 'bg-white text-black' : 'text-gray-400 hover:bg-gray-800'
                            }`}
                    >
                        Academic Growth
                    </button>
                    <button
                        onClick={() => setActiveTab('technical')}
                        className={`flex-1 py-3 px-6 rounded-lg font-semibold text-sm transition-all ${activeTab === 'technical' ? 'bg-white text-black' : 'text-gray-400 hover:bg-gray-800'
                            }`}
                    >
                        Technical Growth
                    </button>
                </div>
            </div>

            {activeTab === 'academic' ? renderAcademicGrowth() : renderTechnicalGrowth()}
        </div>
    );
};

export default Growth;
