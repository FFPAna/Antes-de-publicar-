
import React from 'react';
import { Question, Answers } from '../types';

interface QuestionCardProps {
  question: Question;
  onAnswer: (key: keyof Answers, answer: boolean) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 w-full animate-fade-in">
      <p className="text-slate-800 text-center text-xl font-medium mb-6">{question.text}</p>
      <div className="flex justify-center items-center gap-4">
        <button
          onClick={() => onAnswer(question.key, true)}
          className="w-32 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105"
        >
          Sim
        </button>
        <button
          onClick={() => onAnswer(question.key, false)}
          className="w-32 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105"
        >
          Não
        </button>
      </div>
    </div>
  );
};

export default QuestionCard;
