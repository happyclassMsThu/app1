import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Volume2, CheckCircle2, XCircle, Home } from 'lucide-react';
import { PracticeType, Topic, VocabularyItem } from '../types';
import { vocabularyData } from '../data/vocabulary';
import { missingLettersData } from '../data/practiceData';

interface PracticeActivityProps {
  type: PracticeType;
  topic: Topic;
  onBack: () => void;
  onHome: () => void;
}

export const PracticeActivity: React.FC<PracticeActivityProps> = ({ type, topic, onBack, onHome }) => {
  const items = vocabularyData.filter(item => item.topic === topic);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [sticker, setSticker] = useState<string | null>(null);

  const currentItem = items[currentIndex];
  const currentMissingLetter = type === 'missing_letters' 
    ? missingLettersData.find(q => q.topic === topic && q.answer.toLowerCase() === currentItem.word.toLowerCase())
    : null;

  const playSound = (isCorrect: boolean) => {
    const audio = new Audio(
      isCorrect 
        ? 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3' 
        : 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3'
    );
    audio.volume = 0.3;
    audio.play().catch(e => console.log('Audio play failed', e));
  };

  const getRandomSticker = (isCorrect: boolean) => {
    const correctStickers = ['🌟', '🎉', '🍦', '🦁', '🎈', '🌈', '🍭', '🎨'];
    const incorrectStickers = ['💡', '🧐', '✍️', '📚', '🌱', '🔍'];
    const list = isCorrect ? correctStickers : incorrectStickers;
    return list[Math.floor(Math.random() * list.length)];
  };

  useEffect(() => {
    if (currentItem) {
      generateOptions();
      setFeedback(null);
      setSticker(null);
    }
  }, [currentIndex, currentItem]);

  const generateOptions = () => {
    if (!currentItem) return;
    
    let allOptions: string[] = [];
    if (type === 'choose_meaning') {
      allOptions = [currentItem.meaning_vi];
      const otherMeanings = vocabularyData
        .filter(i => i.id !== currentItem.id)
        .map(i => i.meaning_vi);
      while (allOptions.length < 4 && otherMeanings.length > 0) {
        const random = otherMeanings[Math.floor(Math.random() * otherMeanings.length)];
        if (!allOptions.includes(random)) allOptions.push(random);
      }
    } else if (type === 'listen_choose' || type === 'match_image' || type === 'missing_letters') {
      allOptions = [currentItem.word];
      const otherWords = vocabularyData
        .filter(i => i.id !== currentItem.id)
        .map(i => i.word);
      while (allOptions.length < 4 && otherWords.length > 0) {
        const random = otherWords[Math.floor(Math.random() * otherWords.length)];
        if (!allOptions.includes(random)) allOptions.push(random);
      }
    }
    setOptions(allOptions.sort(() => Math.random() - 0.5));
  };

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleAnswer = (answer: string) => {
    if (feedback) return;

    const isCorrect = type === 'choose_meaning' 
      ? answer === currentItem.meaning_vi 
      : answer === currentItem.word;

    playSound(isCorrect);
    setSticker(getRandomSticker(isCorrect));

    if (isCorrect) {
      setFeedback('correct');
      setScore(score + 1);
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      if (currentIndex < items.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setIsFinished(true);
      }
    }, 1500);
  };

  if (isFinished) {
    return (
      <div className="p-4 text-center max-w-md mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-8 border-secondary rounded-[3rem] p-12 shadow-xl"
        >
          <h2 className="text-4xl font-bold text-primary mb-6">Well Done!</h2>
          <p className="text-2xl mb-8">Your Score: <span className="text-primary font-bold">{score} / {items.length}</span></p>
          <div className="flex flex-col gap-4">
            <button onClick={onBack} className="btn-primary w-full">Back to Menu</button>
            <button onClick={onHome} className="btn-secondary w-full">Go to Home</button>
          </div>
        </motion.div>
      </div>
    );
  }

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
        <h2 className="text-2xl font-bold text-primary">{topic} - Practice</h2>
        <span className="ml-auto text-gray-500 font-bold">{currentIndex + 1} / {items.length}</span>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full text-center"
          >
            {type === 'choose_meaning' && (
              <div className="mb-8">
                <h3 className="text-2xl text-gray-500 mb-2">What does this word mean?</h3>
                <h2 className="text-6xl font-bold text-primary">{currentItem.word}</h2>
              </div>
            )}

            {type === 'listen_choose' && (
              <div className="mb-8">
                <h3 className="text-2xl text-gray-500 mb-4">Listen and choose the word</h3>
                <button
                  onClick={() => playAudio(currentItem.word)}
                  className="bg-primary text-white p-8 rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  <Volume2 className="w-16 h-16" />
                </button>
              </div>
            )}

            {type === 'match_image' && (
              <div className="mb-8">
                <h3 className="text-2xl text-gray-500 mb-4">Choose the correct word for this image</h3>
                <div className="w-48 h-48 bg-gray-100 rounded-3xl mx-auto flex items-center justify-center text-gray-400 border-4 border-secondary">
                  <span>Image Placeholder</span>
                </div>
              </div>
            )}

            {type === 'missing_letters' && (
              <div className="mb-8">
                <h3 className="text-2xl text-gray-500 mb-4">Complete the word:</h3>
                <div className="flex justify-center gap-2 mb-4 flex-wrap">
                  {(currentMissingLetter?.question || currentItem.word).split('').map((char, idx) => (
                    <div key={idx} className="w-12 h-16 border-b-4 border-primary flex items-center justify-center text-4xl font-bold text-primary">
                      {char === '_' ? '_' : char}
                    </div>
                  ))}
                </div>
                <p className="text-2xl text-gray-600 italic">({currentItem.meaning_vi})</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  disabled={!!feedback}
                  className={`p-6 rounded-3xl text-xl font-bold border-4 transition-all ${
                    feedback === 'correct' && (type === 'choose_meaning' ? option === currentItem.meaning_vi : option === currentItem.word)
                      ? 'bg-green-100 border-green-500 text-green-700'
                      : feedback === 'incorrect' && (type === 'choose_meaning' ? option === currentItem.meaning_vi : option === currentItem.word)
                      ? 'bg-green-50 border-green-300 text-green-600'
                      : 'bg-white border-secondary text-primary hover:border-primary'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-8 left-1/2 -translate-x-1/2 p-6 rounded-full shadow-2xl flex items-center gap-4 ${
              feedback === 'correct' ? 'bg-green-500' : 'bg-red-500'
            } text-white`}
          >
            <span className="text-4xl">{sticker}</span>
            {feedback === 'correct' ? (
              <>
                <CheckCircle2 className="w-8 h-8" />
                <span className="text-2xl font-bold">Great Job!</span>
              </>
            ) : (
              <>
                <XCircle className="w-8 h-8" />
                <span className="text-2xl font-bold">Try Again!</span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
