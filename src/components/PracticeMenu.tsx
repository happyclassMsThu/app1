import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Type, Volume2, HelpCircle, LayoutGrid, Home } from 'lucide-react';
import { PracticeType } from '../types';

interface PracticeMenuProps {
  onSelect: (type: PracticeType) => void;
  onBack: () => void;
  onHome: () => void;
}

export const PracticeMenu: React.FC<PracticeMenuProps> = ({ onSelect, onBack, onHome }) => {
  const activities = [
    { id: 'choose_meaning' as PracticeType, label: 'Choose Meaning', icon: <HelpCircle className="w-8 h-8" />, color: 'bg-blue-500' },
    { id: 'listen_choose' as PracticeType, label: 'Listen & Choose', icon: <Volume2 className="w-8 h-8" />, color: 'bg-green-500' },
    { id: 'missing_letters' as PracticeType, label: 'Missing Letters', icon: <Type className="w-8 h-8" />, color: 'bg-orange-500' },
    { id: 'match_image' as PracticeType, label: 'Match Image', icon: <LayoutGrid className="w-8 h-8" />, color: 'bg-red-500' },
  ];

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <div className="flex items-center mb-12">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-secondary rounded-full transition-colors mr-2"
          title="Back"
        >
          <ArrowLeft className="w-8 h-8 text-primary" />
        </button>
        <button 
          onClick={onHome}
          className="p-2 hover:bg-secondary rounded-full transition-colors mr-4"
          title="Home"
        >
          <Home className="w-8 h-8 text-primary" />
        </button>
        <h2 className="text-3xl font-bold text-primary">Practice Activities</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {activities.map((activity, index) => (
          <motion.button
            key={activity.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(activity.id)}
            className={`${activity.color} text-white p-8 rounded-[2.5rem] flex flex-col items-center gap-4 shadow-xl hover:scale-105 transition-transform active:scale-95`}
          >
            <div className="bg-white/20 p-4 rounded-2xl">
              {activity.icon}
            </div>
            <span className="text-xl font-bold">{activity.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
