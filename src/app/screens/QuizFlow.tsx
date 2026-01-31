import React, { useState } from 'react';
import { useAppStore } from '../../store';
import { Card, Button, Badge } from '../ui/Base';
import { CheckCircle, XCircle, Play, Calendar, ArrowRight, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

const MOCK_QUESTIONS = [
  {
    id: 1,
    text: "What is the discriminant of a quadratic equation ax² + bx + c = 0?",
    options: ["b² - 4ac", "b² + 4ac", "2ax + b", "None of the above"],
    correct: 0
  },
  {
    id: 2,
    text: "If the discriminant is zero, the roots are:",
    options: ["Real and distinct", "Real and equal", "Imaginary", "Undefined"],
    correct: 1
  },
  {
    id: 3,
    text: "Which method guarantees a solution for any quadratic equation?",
    options: ["Factoring", "Quadratic Formula", "Graphing", "Guessing"],
    correct: 1
  }
];

export const Quiz = () => {
  const { navigate, goBack } = useAppStore();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const handleNext = () => {
    if (selected !== null) {
      setAnswers([...answers, selected]);
      setSelected(null);
      if (currentQ < MOCK_QUESTIONS.length - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        // Calculate score and nav to result
        const finalAnswers = [...answers, selected];
        const score = finalAnswers.reduce((acc, ans, idx) => acc + (ans === MOCK_QUESTIONS[idx].correct ? 1 : 0), 0);
        const percent = Math.round((score / MOCK_QUESTIONS.length) * 100);
        navigate('QuizResult', { score: percent, answers: finalAnswers });
      }
    }
  };

  const question = MOCK_QUESTIONS[currentQ];
  const progress = ((currentQ + 1) / MOCK_QUESTIONS.length) * 100;

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-8">
        <div className="flex justify-between text-sm font-medium text-gray-500 mb-2">
          <span>Question {currentQ + 1} of {MOCK_QUESTIONS.length}</span>
          <span>Math - Quadratic Equations</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full">
          <motion.div 
            className="h-full bg-indigo-600 rounded-full" 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <Card className="p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{question.text}</h2>
        
        <div className="space-y-3">
          {question.options.map((opt, idx) => (
            <div 
              key={idx}
              onClick={() => setSelected(idx)}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                selected === idx 
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-900' 
                  : 'border-gray-200 hover:border-indigo-300'
              }`}
            >
              <span className="font-medium">{opt}</span>
              {selected === idx && <div className="w-4 h-4 rounded-full bg-indigo-600" />}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Button onClick={handleNext} disabled={selected === null} size="lg">
            {currentQ === MOCK_QUESTIONS.length - 1 ? 'Submit Quiz' : 'Next Question'}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export const QuizResult = () => {
  const { viewParams, navigate } = useAppStore();
  const score = viewParams?.score || 0;
  
  const isPass = score >= 60;

  return (
    <div className="max-w-3xl mx-auto py-8 text-center">
      <div className="mb-8">
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center border-8 ${isPass ? 'border-green-100 text-green-600' : 'border-orange-100 text-orange-600'}`}
        >
          <span className="text-4xl font-bold">{score}%</span>
        </motion.div>
        <h1 className="text-3xl font-bold mt-4">{isPass ? 'Great job!' : 'Needs Improvement'}</h1>
        <p className="text-gray-500">You've mastered the basics, but struggled with "Complex Roots".</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 text-left">
        <Card className="p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <CheckCircle className="text-green-500" /> Strong Areas
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
             <li>• Discriminant Formula</li>
             <li>• Real Roots calculation</li>
          </ul>
        </Card>
        
        <Card className="p-6 border-orange-200 bg-orange-50">
          <h3 className="font-bold mb-4 flex items-center gap-2 text-orange-800">
            <AlertTriangle className="text-orange-500" /> Weak Areas
          </h3>
          <ul className="space-y-2 text-sm text-orange-800">
             <li>• Complex/Imaginary Roots</li>
             <li>• High Exam Weightage!</li>
          </ul>
          <Button 
            size="sm" 
            className="mt-4 w-full bg-orange-600 hover:bg-orange-700 text-white border-none"
            onClick={() => navigate('RemedialVideo', { topicId: 'math-1' })}
          >
            <Play size={16} className="mr-2" fill="currentColor" /> Watch Remedial Video
          </Button>
        </Card>
      </div>

      <div className="mt-8 flex gap-4 justify-center">
        <Button variant="outline" onClick={() => navigate('Timetable')}>
          <Calendar size={16} className="mr-2" /> Add Weak Topics to Plan
        </Button>
        <Button onClick={() => navigate('Dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
};
