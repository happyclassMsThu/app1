export type Topic = 
  | 'Family' 
  | 'School' 
  | 'Food and Drink' 
  | 'Animals' 
  | 'Toys' 
  | 'Clothes' 
  | 'House' 
  | 'Body' 
  | 'Weather' 
  | 'Daily Activities';

export interface VocabularyItem {
  id: string;
  topic: Topic;
  word: string;
  ipa: string;
  meaning_vi: string;
  audio?: string;
  image?: string;
}

export type Screen = 
  | 'home' 
  | 'topics' 
  | 'learn' 
  | 'practice_menu' 
  | 'practice_activity' 
  | 'ai_pronunciation' 
  | 'mini_test' 
  | 'user_guide';

export type PracticeType = 
  | 'choose_meaning' 
  | 'listen_choose' 
  | 'missing_letters' 
  | 'match_image';
