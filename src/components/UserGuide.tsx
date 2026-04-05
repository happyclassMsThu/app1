import React from 'react';
import { ArrowLeft, BookOpen, Gamepad2, GraduationCap, Volume2, Home } from 'lucide-react';

interface UserGuideProps {
  onBack: () => void;
  onHome: () => void;
}

export const UserGuide: React.FC<UserGuideProps> = ({ onBack, onHome }) => {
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
        <h2 className="text-3xl font-bold text-primary">How to Use</h2>
      </div>

      <div className="space-y-8">
        <section className="flex gap-6 items-start">
          <div className="bg-primary p-4 rounded-2xl text-white shrink-0">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-primary mb-2">Learn Vocabulary</h3>
            <p className="text-lg text-gray-600">Pick a topic and learn new words one by one. You can see the English word, its pronunciation (IPA), and Vietnamese meaning.</p>
          </div>
        </section>

        <section className="flex gap-6 items-start">
          <div className="bg-pink-500 p-4 rounded-2xl text-white shrink-0">
            <Gamepad2 className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-primary mb-2">Practice</h3>
            <p className="text-lg text-gray-600">Play fun games to remember words better! We have 4 types of activities to help you practice listening and reading.</p>
          </div>
        </section>

        <section className="flex gap-6 items-start">
          <div className="bg-purple-600 p-4 rounded-2xl text-white shrink-0">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-primary mb-2">Mini Test</h3>
            <p className="text-lg text-gray-600">Take a quick quiz of 10 questions to see how much you've learned. You'll get a score at the end!</p>
          </div>
        </section>

        <section className="flex gap-6 items-start">
          <div className="bg-blue-500 p-4 rounded-2xl text-white shrink-0">
            <Volume2 className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-primary mb-2">Audio Support</h3>
            <p className="text-lg text-gray-600">Click the purple speaker button anytime you see it to hear how the word is pronounced.</p>
          </div>
        </section>
      </div>

      <button onClick={onBack} className="btn-primary w-full mt-12">Got it!</button>
    </div>
  );
};
