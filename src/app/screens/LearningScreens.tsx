import React, { useState } from 'react';
import { useAppStore } from '../../store';
import { Card, Button, Badge, Input } from '../ui/Base';
import { BookOpen, CheckCircle, Circle, Play, PenTool, Calendar, Clock, ChevronRight, ArrowLeft } from 'lucide-react';
import { Subject, Topic } from '../mockData';
import { motion } from 'motion/react';

export const Lessons = () => {
  const { subjects, navigate } = useAppStore();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Your Subjects</h1>
      
      <div className="grid gap-6">
        {subjects.map((subject) => (
          <Card key={subject.id} className="overflow-hidden">
            <div className={`h-2 ${subject.color}`} />
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">{subject.name}</h2>
                <span className="text-sm font-medium text-gray-500">{subject.progress}% Complete</span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-100 rounded-full h-2 mb-6">
                <div 
                  className={`h-2 rounded-full ${subject.color.replace('bg-', 'bg-')}`} 
                  style={{ width: `${subject.progress}%` }} 
                />
              </div>

              {/* Topic List */}
              <div className="space-y-3">
                {subject.topics.map((topic) => (
                  <div 
                    key={topic.id}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors cursor-pointer group"
                    onClick={() => navigate('TopicDetail', { topicId: topic.id })}
                  >
                    <div className="flex items-center gap-3">
                      {topic.status === 'mastered' ? (
                        <CheckCircle className="text-green-500" size={20} />
                      ) : topic.status === 'in-progress' ? (
                        <Clock className="text-orange-500" size={20} />
                      ) : (
                        <Circle className="text-gray-300" size={20} />
                      )}
                      <div>
                        <div className="font-medium text-gray-900">{topic.name}</div>
                        {topic.hasRemedial && (
                           <span className="text-xs text-orange-600 font-medium flex items-center gap-1 mt-0.5">
                             <Play size={10} fill="currentColor" /> Remedial Video Available
                           </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); navigate('TopicDetail', { topicId: topic.id })}}>Study</Button>
                      <Button size="sm" variant="outline" className="p-2" onClick={(e) => { e.stopPropagation(); navigate('Quiz', { topicId: topic.id })}}>
                        <PenTool size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export const TopicDetail = () => {
  const { viewParams, subjects, navigate, goBack } = useAppStore();
  const [activeTab, setActiveTab] = useState<'learn' | 'quiz' | 'revision' | 'notes'>('learn');

  const topicId = viewParams?.topicId;
  // Find topic
  let topic: Topic | undefined;
  let subject: Subject | undefined;
  
  for (const s of subjects) {
    const t = s.topics.find(t => t.id === topicId);
    if (t) {
      topic = t;
      subject = s;
      break;
    }
  }

  if (!topic || !subject) return <div>Topic not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-gray-500 mb-4">
        <button onClick={goBack} className="hover:text-gray-900 flex items-center gap-1">
          <ArrowLeft size={16} /> Back
        </button>
        <span>/</span>
        <span>{subject.name}</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{topic.name}</h1>
          <div className="flex items-center gap-3">
            <Badge variant={topic.status === 'mastered' ? 'success' : 'default'}>{topic.status.replace('-', ' ')}</Badge>
            <Badge variant="outline">Importance: {topic.importance}</Badge>
          </div>
        </div>
        <Button onClick={() => navigate('Chat', { topicId: topic.id })}>
           Ask AI Assistant
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {['learn', 'quiz', 'revision', 'notes'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                activeTab === tab
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <Card className="p-6 min-h-[400px]">
        {activeTab === 'learn' && (
          <div className="space-y-6">
            <div className="aspect-video bg-gray-900 rounded-xl flex items-center justify-center relative overflow-hidden group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop" className="opacity-50 absolute inset-0 w-full h-full object-cover" alt="Video thumb" />
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform z-10">
                <Play size={32} className="text-white ml-1" fill="currentColor" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Overview</h3>
              <p className="text-gray-600 leading-relaxed">
                In this lesson, we will cover the fundamental concepts of {topic.name}. 
                We'll start with the basic definitions, explore key theorems, and walk through real-world examples.
                Pay special attention to the formulas derived in the second half.
              </p>
            </div>
            <Button className="w-full sm:w-auto">Mark as Studied</Button>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <PenTool size={32} className="text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Ready to test your knowledge?</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Take a quick 10-question quiz to assess your understanding of {topic.name}. 
              Results will update your personalized study plan.
            </p>
            <Button size="lg" onClick={() => navigate('Quiz', { topicId: topic.id })}>
              Start Quiz
            </Button>
          </div>
        )}

        {activeTab === 'revision' && (
          <div>
            <h3 className="text-lg font-bold mb-4">Schedule Revisions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {['Tomorrow', 'In 3 days', 'Next Week', 'Custom'].map((opt) => (
                <button key={opt} className="p-4 rounded-xl border border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all text-center">
                  <Calendar className="mx-auto mb-2 text-gray-400" />
                  <span className="font-medium text-sm">{opt}</span>
                </button>
              ))}
            </div>
            
            <h4 className="font-bold text-gray-900 mb-3">Revision History</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <CheckCircle size={16} className="text-green-500" />
                <span>Revised on Jan 20, 2026 (Score: 85%)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <CheckCircle size={16} className="text-green-500" />
                <span>Revised on Jan 10, 2026</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
           <div className="space-y-4">
             <div className="flex justify-between items-center">
               <h3 className="font-bold">AI Generated Notes</h3>
               <Button variant="outline" size="sm">Regenerate</Button>
             </div>
             <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100 text-gray-800 leading-relaxed font-serif">
               <ul className="list-disc pl-5 space-y-2">
                 <li>Key concept 1: Definition and scope of {topic.name}.</li>
                 <li>Important formula: E = mc² (contextual placeholder).</li>
                 <li>Common pitfall: Confusing variable X with Y in complex scenarios.</li>
                 <li>Exam tip: Always show your working steps for partial credit.</li>
               </ul>
             </div>
             <textarea 
               className="w-full p-4 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" 
               rows={5} 
               placeholder="Add your own notes here..."
             />
           </div>
        )}
      </Card>
    </div>
  );
};
