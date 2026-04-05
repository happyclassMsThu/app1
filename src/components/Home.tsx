import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Gamepad2, GraduationCap, Info, Mic, Sparkles, Volume2 } from 'lucide-react';
import { Screen, VocabularyItem } from '../types';
import { vocabularyData } from '../data/vocabulary';

interface HomeProps {
  onNavigate: (screen: Screen) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const menuItems = [
    { id: 'learn' as Screen, label: 'Learn Vocabulary', icon: <BookOpen className="w-8 h-8" />, color: 'bg-primary' },
    { id: 'practice_menu' as Screen, label: 'Practice', icon: <Gamepad2 className="w-8 h-8" />, color: 'bg-pink-500' },
    { id: 'ai_pronunciation' as Screen, label: 'AI Pronunciation', icon: <Mic className="w-8 h-8" />, color: 'bg-blue-500' },
    { id: 'mini_test' as Screen, label: 'Mini Test', icon: <GraduationCap className="w-8 h-8" />, color: 'bg-purple-600' },
    { id: 'user_guide' as Screen, label: 'User Guide', icon: <Info className="w-8 h-8" />, color: 'bg-pink-400' },
  ];

  const [wordOfTheDay, setWordOfTheDay] = React.useState<VocabularyItem | null>(null);

  React.useEffect(() => {
    // Select a word based on the day of the year
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const word = vocabularyData[dayOfYear % vocabularyData.length];
    setWordOfTheDay(word);
  }, []);

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-5xl font-bold text-primary mb-4">English for Kids</h1>
        <p className="text-xl text-gray-600">Let's learn English together!</p>
      </motion.div>

      {wordOfTheDay && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-2xl bg-secondary/30 border-4 border-secondary rounded-[2.5rem] p-6 mb-10 flex flex-col md:flex-row items-center gap-6 shadow-sm"
        >
          <div className="bg-white p-4 rounded-3xl shadow-md">
            <Sparkles className="w-10 h-10 text-yellow-500" />
          </div>
          <div className="flex-grow text-center md:text-left">
            <h3 className="text-primary font-bold text-lg uppercase tracking-wider mb-1">Word of the Day</h3>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <h2 className="text-4xl font-bold text-primary">{wordOfTheDay.word}</h2>
              <button 
                onClick={() => playAudio(wordOfTheDay.word)}
                className="text-primary hover:scale-110 transition-transform"
              >
                <Volume2 className="w-6 h-6" />
              </button>
            </div>
            <p className="text-xl text-purple-600 font-medium">{wordOfTheDay.meaning_vi} • <span className="font-mono text-lg">{wordOfTheDay.ipa}</span></p>
          </div>
          <button 
            onClick={() => onNavigate('learn')}
            className="bg-primary text-white px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-transform"
          >
            Learn More
          </button>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onNavigate(item.id)}
            className={`${item.color} text-white p-8 rounded-[2rem] flex flex-col items-center gap-4 shadow-xl hover:scale-105 transition-transform active:scale-95`}
          >
            <div className="bg-white/20 p-4 rounded-2xl">
              {item.icon}
            </div>
            <span className="text-2xl font-bold">{item.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
