/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Home } from './components/Home';
import { TopicSelection } from './components/TopicSelection';
import { LearningScreen } from './components/LearningScreen';
import { PracticeMenu } from './components/PracticeMenu';
import { PracticeActivity } from './components/PracticeActivity';
import { MiniTest } from './components/MiniTest';
import { UserGuide } from './components/UserGuide';
import { AIPronunciationScreen } from './components/AIPronunciationScreen';
import { Screen, Topic, PracticeType } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [practiceType, setPracticeType] = useState<PracticeType | null>(null);
  const [navigationSource, setNavigationSource] = useState<Screen>('home');

  const navigateTo = (screen: Screen) => {
    if (screen === 'learn' || screen === 'practice_menu' || screen === 'mini_test' || screen === 'ai_pronunciation') {
      setNavigationSource(screen);
      setCurrentScreen('topics');
    } else {
      setCurrentScreen(screen);
    }
  };

  const handleTopicSelect = (topic: Topic) => {
    setSelectedTopic(topic);
    if (navigationSource === 'learn') {
      setCurrentScreen('learn');
    } else if (navigationSource === 'practice_menu') {
      setCurrentScreen('practice_menu');
    } else if (navigationSource === 'mini_test') {
      setCurrentScreen('mini_test');
    } else if (navigationSource === 'ai_pronunciation') {
      setCurrentScreen('ai_pronunciation');
    }
  };

  const handlePracticeTypeSelect = (type: PracticeType) => {
    setPracticeType(type);
    setCurrentScreen('practice_activity');
  };

  const goBack = () => {
    if (currentScreen === 'topics') {
      setCurrentScreen('home');
    } else if (currentScreen === 'learn' || currentScreen === 'practice_menu' || currentScreen === 'mini_test' || currentScreen === 'ai_pronunciation') {
      setCurrentScreen('topics');
    } else if (currentScreen === 'practice_activity') {
      setCurrentScreen('practice_menu');
    } else {
      setCurrentScreen('home');
    }
  };

  const goToHome = () => {
    setCurrentScreen('home');
    setSelectedTopic(null);
    setPracticeType(null);
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-secondary selection:text-primary">
      <main className="container mx-auto py-8 px-4">
        {currentScreen === 'home' && <Home onNavigate={navigateTo} />}
        
        {currentScreen === 'topics' && (
          <TopicSelection 
            onSelect={handleTopicSelect} 
            onBack={goBack} 
            onHome={goToHome}
            title={
              navigationSource === 'learn' ? 'Choose a Topic to Learn' :
              navigationSource === 'practice_menu' ? 'Choose a Topic to Practice' :
              navigationSource === 'ai_pronunciation' ? 'Choose a Topic for AI' :
              'Choose a Topic for Test'
            }
          />
        )}

        {currentScreen === 'learn' && selectedTopic && (
          <LearningScreen topic={selectedTopic} onBack={goBack} onHome={goToHome} />
        )}

        {currentScreen === 'practice_menu' && (
          <PracticeMenu onSelect={handlePracticeTypeSelect} onBack={goBack} onHome={goToHome} />
        )}

        {currentScreen === 'practice_activity' && selectedTopic && practiceType && (
          <PracticeActivity type={practiceType} topic={selectedTopic} onBack={goBack} onHome={goToHome} />
        )}

        {currentScreen === 'ai_pronunciation' && selectedTopic && (
          <AIPronunciationScreen topic={selectedTopic} onBack={goBack} onHome={goToHome} />
        )}

        {currentScreen === 'mini_test' && selectedTopic && (
          <MiniTest topic={selectedTopic} onBack={goBack} onHome={goToHome} />
        )}

        {currentScreen === 'user_guide' && (
          <UserGuide onBack={goBack} onHome={goToHome} />
        )}
      </main>
    </div>
  );
}
