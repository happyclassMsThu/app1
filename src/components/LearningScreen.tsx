import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, Volume2, Home } from 'lucide-react';
import { VocabularyItem, Topic } from '../types';
import { vocabularyData } from '../data/vocabulary';

interface LearningScreenProps {
  topic: Topic;
  onBack: () => void;
  onHome: () => void;
}

export const LearningScreen: React.FC<LearningScreenProps> = ({ topic, onBack, onHome }) => {
  const items = vocabularyData.filter(item => item.topic === topic);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentItem = items[currentIndex];

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const next = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (!currentItem) return null;

  return (
    <div className="p-4 max-w-2xl mx-auto flex flex-col min-h-[80vh]">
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
        <h2 className="text-2xl font-bold text-primary">{topic}</h2>
        <span className="ml-auto text-gray-500 font-bold">
          {currentIndex + 1} / {items.length}
        </span>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="w-full bg-white border-8 border-secondary rounded-[3rem] p-12 shadow-xl text-center flex flex-col items-center gap-6"
          >
            <div className="w-48 h-48 bg-gray-100 rounded-3xl flex items-center justify-center text-gray-400 mb-4">
              {/* Image Placeholder */}
              <span className="text-sm">Image Placeholder</span>
            </div>

            <h3 className="text-6xl font-bold text-primary">{currentItem.word}</h3>
            <p className="text-2xl text-purple-400 font-mono">{currentItem.ipa}</p>
            <p className="text-3xl text-gray-600 font-medium">{currentItem.meaning_vi}</p>

            <button
              onClick={() => playAudio(currentItem.word)}
              className="mt-4 bg-primary text-white p-6 rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
            >
              <Volume2 className="w-10 h-10" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-between mt-12 gap-4">
        <button
          onClick={prev}
          disabled={currentIndex === 0}
          className="flex-1 bg-secondary text-primary p-6 rounded-3xl font-bold text-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-8 h-8" /> Previous
        </button>
        <button
          onClick={next}
          disabled={currentIndex === items.length - 1}
          className="flex-1 bg-primary text-white p-6 rounded-3xl font-bold text-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};
