import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Home } from 'lucide-react';
import { topics } from '../data/vocabulary';
import { Topic } from '../types';

interface TopicSelectionProps {
  onSelect: (topic: Topic) => void;
  onBack: () => void;
  onHome: () => void;
  title: string;
}

export const TopicSelection: React.FC<TopicSelectionProps> = ({ onSelect, onBack, onHome, title }) => {
  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="flex items-center mb-8">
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
        <h2 className="text-3xl font-bold text-primary">{title}</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {topics.map((topic, index) => (
          <motion.button
            key={topic}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelect(topic as Topic)}
            className="bg-white border-4 border-secondary rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-primary transition-all text-center flex flex-col items-center justify-center min-h-[120px]"
          >
            <span className="text-xl font-bold text-primary">{topic}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
