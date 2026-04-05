import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle2, XCircle, Trophy, Volume2, Home } from 'lucide-react';
import { Topic, VocabularyItem } from '../types';
import { vocabularyData } from '../data/vocabulary';

interface MiniTestProps {
  topic: Topic;
  onBack: () => void;
  onHome: () => void;
}

interface Question {
  type: 'meaning' | 'audio' | 'spelling';
  word: VocabularyItem;
  options: string[];
  correctAnswer: string;
}

export const MiniTest: React.FC<MiniTestProps> = ({ topic, onBack, onHome }) => {
  const items = vocabularyData.filter(item => item.topic === topic);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [sticker, setSticker] = useState<string | null>(null);

  useEffect(() => {
    generateTest();
  }, [topic]);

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

  const generateTest = () => {
    const testQuestions: Question[] = items.map(item => {
      const type = ['meaning', 'audio', 'spelling'][Math.floor(Math.random() * 3)] as Question['type'];
      let options: string[] = [];
      let correctAnswer = '';

      if (type === 'meaning') {
        correctAnswer = item.meaning_vi;
        options = [correctAnswer];
        const others = vocabularyData.filter(i => i.id !== item.id).map(i => i.meaning_vi);
        while (options.length < 4) {
          const r = others[Math.floor(Math.random() * others.length)];
          if (!options.includes(r)) options.push(r);
        }
      } else {
        correctAnswer = item.word;
        options = [correctAnswer];
        const others = vocabularyData.filter(i => i.id !== item.id).map(i => i.word);
        while (options.length < 4) {
          const r = others[Math.floor(Math.random() * others.length)];
          if (!options.includes(r)) options.push(r);
        }
      }

      return {
        type,
        word: item,
        correctAnswer,
        options: options.sort(() => Math.random() - 0.5)
      };
    });
    setQuestions(testQuestions.sort(() => Math.random() - 0.5).slice(0, 10));
  };

  const handleAnswer = (answer: string) => {
    if (feedback) return;

    const isCorrect = answer === questions[currentIndex].correctAnswer;
    playSound(isCorrect);
    setSticker(getRandomSticker(isCorrect));
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);

    setTimeout(() => {
      setFeedback(null);
      setSticker(null);
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setIsFinished(true);
      }
    }, 1500);
  };

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const calculateScore = () => {
    return userAnswers.reduce((acc, ans, idx) => {
      return ans === questions[idx].correctAnswer ? acc + 1 : acc;
    }, 0);
  };

  if (isFinished && !showResults) {
    const score = calculateScore();
    return (
      <div className="p-4 text-center max-w-md mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-8 border-secondary rounded-[3rem] p-12 shadow-xl"
        >
          <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-primary mb-6">Test Complete!</h2>
          <p className="text-2xl mb-8">Your Score: <span className="text-primary font-bold">{score} / {questions.length}</span></p>
          <div className="flex flex-col gap-4">
            <button onClick={() => setShowResults(true)} className="btn-secondary w-full">Review Answers</button>
            <button onClick={onBack} className="btn-primary w-full">Back to Menu</button>
            <button onClick={onHome} className="btn-secondary w-full">Go to Home</button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="p-4 max-w-2xl mx-auto">
        <div className="flex items-center mb-8">
          <button onClick={onBack} className="p-2 hover:bg-secondary rounded-full transition-colors mr-4">
            <ArrowLeft className="w-8 h-8 text-primary" />
          </button>
          <h2 className="text-3xl font-bold text-primary">Review Results</h2>
        </div>
        <div className="space-y-4">
          {questions.map((q, idx) => (
            <div key={idx} className={`p-6 rounded-3xl border-4 ${userAnswers[idx] === q.correctAnswer ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-lg">Question {idx + 1}</span>
                {userAnswers[idx] === q.correctAnswer ? <CheckCircle2 className="text-green-500" /> : <XCircle className="text-red-500" />}
              </div>
              <p className="text-xl mb-2">Word: <span className="font-bold text-primary">{q.word.word}</span></p>
              <p className="text-gray-600">Your answer: <span className={userAnswers[idx] === q.correctAnswer ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>{userAnswers[idx]}</span></p>
              {userAnswers[idx] !== q.correctAnswer && (
                <p className="text-green-600 font-bold">Correct answer: {q.correctAnswer}</p>
              )}
            </div>
          ))}
        </div>
        <button onClick={onBack} className="btn-primary w-full mt-8">Finish Review</button>
      </div>
    );
  }

  const q = questions[currentIndex];
  if (!q) return null;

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
        <h2 className="text-2xl font-bold text-primary">{topic} - Test</h2>
        <span className="ml-auto text-gray-500 font-bold">{currentIndex + 1} / {questions.length}</span>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full text-center"
          >
            {q.type === 'meaning' && (
              <div className="mb-8">
                <h3 className="text-2xl text-gray-500 mb-2">What is the meaning of:</h3>
                <h2 className="text-6xl font-bold text-primary">{q.word.word}</h2>
              </div>
            )}

            {q.type === 'audio' && (
              <div className="mb-8">
                <h3 className="text-2xl text-gray-500 mb-4">Listen and choose the word:</h3>
                <button
                  onClick={() => playAudio(q.word.word)}
                  className="bg-primary text-white p-8 rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  <Volume2 className="w-16 h-16" />
                </button>
              </div>
            )}

            {q.type === 'spelling' && (
              <div className="mb-8">
                <h3 className="text-2xl text-gray-500 mb-2">Choose the correct spelling for:</h3>
                <h2 className="text-5xl font-bold text-primary">{q.word.meaning_vi}</h2>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {q.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  disabled={!!feedback}
                  className={`border-4 p-6 rounded-3xl text-xl font-bold transition-all shadow-sm ${
                    feedback === 'correct' && option === q.correctAnswer
                      ? 'bg-green-100 border-green-500 text-green-700'
                      : feedback === 'incorrect' && option === q.correctAnswer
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
