
import React, { useState, useCallback, useMemo } from 'react';
import { Post, Answers, Recommendation, RecommendationType } from './types';
import { POSTS, QUESTIONS } from './constants';
import { generateRecommendationExplanation } from './services/geminiService';
import PostCard from './components/PostCard';
import QuestionCard from './components/QuestionCard';
import ProgressBar from './components/ProgressBar';
import RecommendationCard from './components/RecommendationCard';

type GameState = 'start' | 'checking' | 'loading' | 'result';

const initialAnswers: Answers = {
  author: null,
  source: null,
  date: null,
  emotion: null,
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentPostIndex, setCurrentPostIndex] = useState<number>(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);

  const currentPost = useMemo(() => POSTS[currentPostIndex], [currentPostIndex]);

  const determineRecommendationType = (currentAnswers: Answers): RecommendationType => {
    const { author, source, date, emotion } = currentAnswers;
    const yesCount = [author, source, date].filter(a => a === true).length;

    if (emotion && (!author || !source)) {
      return RecommendationType.DoNotShare;
    }
    if (yesCount === 0) {
      return RecommendationType.DoNotShare;
    }
    if (yesCount === 3 && !emotion) {
      return RecommendationType.SeemsReliable;
    }
    return RecommendationType.ShareCarefully;
  };

  const processRecommendation = useCallback(async (finalAnswers: Answers) => {
    setGameState('loading');
    const recommendationType = determineRecommendationType(finalAnswers);
    const explanation = await generateRecommendationExplanation(currentPost, finalAnswers, recommendationType);
    
    setRecommendation({
      type: recommendationType,
      explanation: explanation,
    });
    setGameState('result');
  }, [currentPost]);

  const handleAnswer = (key: keyof Answers, answer: boolean) => {
    const newAnswers = { ...answers, [key]: answer };
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      processRecommendation(newAnswers);
    }
  };

  const handleNextPost = () => {
    setCurrentPostIndex(prev => (prev + 1) % POSTS.length);
    resetState();
  };

  const resetState = () => {
    setGameState('checking');
    setCurrentQuestionIndex(0);
    setAnswers(initialAnswers);
    setRecommendation(null);
  }

  const handleStart = () => {
    setGameState('checking');
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto space-y-6">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800">Antes de partilhar, verifica</h1>
          <p className="text-slate-600 mt-2 text-lg">Uma ferramenta simples para pensar antes de clicar em 'Partilhar'.</p>
        </header>
        
        <main className="p-4 md:p-6 bg-slate-50 rounded-xl shadow-inner">
          {gameState === 'start' && (
            <div className="text-center p-8">
              <button
                onClick={handleStart}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105"
              >
                Começar a Verificar
              </button>
            </div>
          )}

          {(gameState === 'checking' || gameState === 'loading' || gameState === 'result') && (
            <div className="space-y-6">
              <PostCard text={currentPost.text} />

              {gameState === 'checking' && (
                <>
                  <ProgressBar current={currentQuestionIndex} total={QUESTIONS.length} />
                  <QuestionCard question={QUESTIONS[currentQuestionIndex]} onAnswer={handleAnswer} />
                </>
              )}

              {gameState === 'loading' && (
                <div className="flex items-center justify-center p-8 bg-white rounded-lg shadow-sm">
                  <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <p className="text-slate-700 text-xl font-medium">A analisar as suas respostas...</p>
                </div>
              )}

              {gameState === 'result' && recommendation && (
                <>
                  <RecommendationCard recommendation={recommendation} />
                  <div className="text-center pt-4">
                     <button
                        onClick={handleNextPost}
                        className="bg-slate-700 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                      >
                        Verificar Outra Publicação
                      </button>
                  </div>
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
