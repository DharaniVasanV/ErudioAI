import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '../../store';
import { Card, Button, Input, Badge } from '../ui/Base';
import { Play, RotateCcw, Check, Mic, Send, User, Bot, ArrowRight, FileText } from 'lucide-react';
import { motion } from 'motion/react';

// Remedial Video Screen
export const RemedialVideo = () => {
  const { goBack, navigate } = useAppStore();
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fix your weak spot: Complex Roots</h1>
          <p className="text-sm text-orange-600 flex items-center gap-1">
             Generated based on your last quiz score (40%)
          </p>
        </div>
        <Button variant="ghost" onClick={goBack}>Close</Button>
      </div>

      <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative group">
         <img src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-60" alt="Video" />
         <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
               <Play size={40} className="ml-1 text-black" fill="currentColor" />
            </button>
         </div>
         <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur text-white p-3 rounded-lg flex justify-between text-sm">
            <span>02:30 / 05:45</span>
            <span>AI Generated Explanation</span>
         </div>
      </div>

      <div className="flex gap-4">
        <Button className="flex-1" onClick={() => navigate('Quiz', { topicId: 'math-1' })}>
          <RotateCcw size={16} className="mr-2" /> Retake Quiz
        </Button>
        <Button variant="outline" className="flex-1" onClick={() => navigate('Dashboard')}>
          <Check size={16} className="mr-2" /> Mark as Understood
        </Button>
      </div>
    </div>
  );
};

// AI Chat Screen
export const Chat = () => {
  const { chatHistory, startChat, viewParams } = useAppStore();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    let chatId = viewParams?.chatId;
    if (!chatId) {
       chatId = startChat(viewParams?.topicId);
    }
    setMessages(chatHistory[chatId] || []);
  }, [viewParams, chatHistory]);

  const handleSend = () => {
    if(!input.trim()) return;
    const newMsg = { id: Date.now().toString(), role: 'user', text: input, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now()+1).toString(),
        role: 'ai',
        text: "That's a great question. The quadratic formula is derived by completing the square on the general quadratic equation ax² + bx + c = 0.",
        timestamp: new Date().toISOString()
      }]);
      scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">AI Learning Companion</h2>
            <p className="text-xs text-gray-500">Always here to help</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'}`}>
              <p className="text-sm leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex gap-2">
           <Button variant="ghost" size="icon" className="text-gray-400">
             <Mic size={20} />
           </Button>
           <Input 
             value={input}
             onChange={e => setInput(e.target.value)}
             onKeyDown={e => e.key === 'Enter' && handleSend()}
             placeholder="Type your doubt here..."
             className="flex-1"
           />
           <Button onClick={handleSend} disabled={!input}>
             <Send size={18} />
           </Button>
        </div>
      </div>
    </div>
  );
};

// Revision Mode Screen
export const RevisionMode = () => {
    const { navigate } = useAppStore();
    const [step, setStep] = useState(1); // 1: Notes, 2: Quiz, 3: Video, 4: Done

    return (
        <div className="max-w-2xl mx-auto py-6">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Revision: Quadratic Equations</h1>
                <Badge>Step {step}/3</Badge>
            </div>

            <Card className="p-6 min-h-[400px] flex flex-col">
                {step === 1 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1">
                        <div className="flex items-center gap-2 mb-4 text-indigo-600 font-bold">
                            <FileText size={20} /> Quick Recap Notes
                        </div>
                        <ul className="space-y-3 list-disc pl-5 text-gray-700 leading-relaxed">
                            <li>Standard form: ax² + bx + c = 0</li>
                            <li>Discriminant Δ = b² - 4ac determines nature of roots.</li>
                            <li>If Δ &gt; 0: Two real distinct roots.</li>
                            <li>If Δ = 0: Two equal real roots.</li>
                            <li>If Δ &lt; 0: No real roots (complex conjugates).</li>
                        </ul>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1">
                         <div className="flex items-center gap-2 mb-4 text-indigo-600 font-bold">
                            <Bot size={20} /> Quick Check
                        </div>
                        <p className="font-medium mb-4">Does a negative discriminant mean the equation has no solutions?</p>
                        <div className="space-y-2">
                            <button className="w-full p-3 border rounded-lg hover:bg-indigo-50 hover:border-indigo-500 text-left">Yes, absolutely.</button>
                            <button className="w-full p-3 border rounded-lg hover:bg-indigo-50 hover:border-indigo-500 text-left">No, it has complex solutions.</button>
                        </div>
                    </motion.div>
                )}
                 {step === 3 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1">
                         <div className="flex items-center gap-2 mb-4 text-indigo-600 font-bold">
                            <Play size={20} /> Revision Video
                        </div>
                        <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                             <Play size={40} className="text-white" fill="currentColor"/>
                        </div>
                        <p className="text-sm text-gray-500 mt-2 text-center">This video focuses on your past mistakes.</p>
                    </motion.div>
                )}

                <div className="mt-6 pt-6 border-t border-gray-100 flex justify-end">
                    <Button onClick={() => step < 3 ? setStep(step + 1) : navigate('Dashboard')}>
                        {step === 3 ? 'Finish Revision' : 'Next Step'} <ArrowRight size={16} className="ml-2" />
                    </Button>
                </div>
            </Card>
        </div>
    );
};
