import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Mic, Square, Volume2, Loader2, CheckCircle2, XCircle, Sparkles, Home } from 'lucide-react';
import { Topic, VocabularyItem } from '../types';
import { vocabularyData } from '../data/vocabulary';
import { analyzePronunciation, PronunciationResult } from '../services/geminiService';

interface AIPronunciationScreenProps {
  topic: Topic;
  onBack: () => void;
  onHome: () => void;
}

export const AIPronunciationScreen: React.FC<AIPronunciationScreenProps> = ({ topic, onBack, onHome }) => {
  const items = vocabularyData.filter(item => item.topic === topic);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const currentItem = items[currentIndex];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = (reader.result as string).split(',')[1];
          await analyze(base64Audio, 'audio/webm');
        };
      };

      mediaRecorder.start();
      setIsRecording(true);
      setError(null);
      setResult(null);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setError("Please allow microphone access to use this feature.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      // Stop all tracks to release the microphone
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const analyze = async (base64Audio: string, mimeType: string) => {
    setIsAnalyzing(true);
    try {
      const analysis = await analyzePronunciation(currentItem.word, base64Audio, mimeType);
      setResult(analysis);
    } catch (err) {
      setError("AI couldn't hear you clearly. Please try again!");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const next = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setResult(null);
      setError(null);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setResult(null);
      setError(null);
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
        <h2 className="text-2xl font-bold text-primary">{topic} - AI Pronunciation</h2>
        <span className="ml-auto text-gray-500 font-bold">{currentIndex + 1} / {items.length}</span>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center gap-8">
        <motion.div
          key={currentItem.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full bg-white border-8 border-secondary rounded-[3rem] p-12 shadow-xl text-center flex flex-col items-center gap-4"
        >
          <h3 className="text-2xl text-gray-500">Say this word:</h3>
          <h2 className="text-6xl font-bold text-primary mb-2">{currentItem.word}</h2>
          <p className="text-2xl text-purple-400 font-mono mb-4">{currentItem.ipa}</p>
          
          <button
            onClick={() => playAudio(currentItem.word)}
            className="bg-secondary text-primary p-4 rounded-full shadow-md hover:scale-110 transition-transform mb-4"
          >
            <Volume2 className="w-8 h-8" />
          </button>

          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={isRecording ? stopRecording : startRecording}
              disabled={isAnalyzing}
              className={`w-24 h-24 rounded-full flex items-center justify-center shadow-2xl transition-colors ${
                isRecording ? 'bg-red-500 animate-pulse' : 'bg-primary'
              } ${isAnalyzing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isAnalyzing ? (
                <Loader2 className="w-12 h-12 text-white animate-spin" />
              ) : isRecording ? (
                <Square className="w-12 h-12 text-white" />
              ) : (
                <Mic className="w-12 h-12 text-white" />
              )}
            </motion.button>
            {isRecording && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full"
              >
                REC
              </motion.div>
            )}
          </div>
          <p className="text-gray-500 font-medium mt-2">
            {isAnalyzing ? "AI is listening..." : isRecording ? "Recording... Click to stop" : "Click to start recording"}
          </p>
        </motion.div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-red-100 border-2 border-red-200 text-red-700 p-4 rounded-2xl flex items-center gap-3"
            >
              <XCircle className="w-6 h-6" />
              <span className="font-bold">{error}</span>
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full bg-white border-4 border-primary rounded-[2.5rem] p-8 shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-8 h-8 text-yellow-500" />
                  <h4 className="text-2xl font-bold text-primary">AI Result</h4>
                </div>
                <div className={`text-3xl font-bold px-6 py-2 rounded-2xl ${
                  result.score >= 80 ? 'bg-green-100 text-green-600' : 
                  result.score >= 50 ? 'bg-yellow-100 text-yellow-600' : 
                  'bg-red-100 text-red-600'
                }`}>
                  {result.score}/100
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-gray-500 font-bold mb-1">AI heard:</p>
                  <p className="text-2xl font-medium text-gray-800 italic">"{result.transcription}"</p>
                </div>
                
                <div>
                  <p className="text-gray-500 font-bold mb-1">Feedback:</p>
                  <p className="text-lg text-gray-700">{result.feedback}</p>
                </div>

                <div className="bg-secondary/30 p-4 rounded-2xl">
                  <p className="text-primary font-bold mb-2">Tips for you:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {result.tips.map((tip, i) => (
                      <li key={i} className="text-gray-700">{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-between mt-8 gap-4">
        <button
          onClick={prev}
          disabled={currentIndex === 0 || isRecording || isAnalyzing}
          className="flex-1 bg-secondary text-primary p-6 rounded-3xl font-bold text-xl flex items-center justify-center gap-2 disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={next}
          disabled={currentIndex === items.length - 1 || isRecording || isAnalyzing}
          className="flex-1 bg-primary text-white p-6 rounded-3xl font-bold text-xl flex items-center justify-center gap-2 disabled:opacity-50"
        >
          Next Word
        </button>
      </div>
    </div>
  );
};
