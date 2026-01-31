import React, { useState } from 'react';
import { useAppStore } from '../../store';
import { Card, Button, Badge } from '../ui/Base';
import { Calendar, RefreshCw, ChevronLeft, ChevronRight, BookOpen, History, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TimetableBlock } from '../mockData';

export const Timetable = () => {
  const { timetable, updateTimetable } = useAppStore();
  const [showRegenerateModal, setShowRegenerateModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const times = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

  // Helper to place blocks
  const getBlockStyle = (block: TimetableBlock) => {
    // Simplified positioning logic for prototype
    const startHour = parseInt(block.startTime.split(':')[0]);
    const endHour = parseInt(block.endTime.split(':')[0]);
    const duration = endHour - startHour;
    
    // Grid row start (assuming 8:00 is row 1)
    const rowStart = (startHour - 8) + 1; 
    
    return {
      gridRow: `${rowStart} / span ${duration}`,
    };
  };

  const handleRegenerate = (option: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowRegenerateModal(false);
      // In a real app, this would update the timetable state
      alert(`Timetable optimized to: ${option}`);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <h1 className="text-2xl font-bold text-gray-900">Weekly Timetable</h1>
        <Button onClick={() => setShowRegenerateModal(true)} className="gap-2">
          <RefreshCw size={18} />
          <span className="hidden sm:inline">Regenerate Plan</span>
        </Button>
      </div>

      {/* Calendar Grid Container */}
      <div className="flex-1 overflow-auto border border-gray-200 rounded-xl bg-white shadow-sm flex flex-col">
        {/* Days Header */}
        <div className="grid grid-cols-8 border-b border-gray-200 bg-gray-50 sticky top-0 z-10">
          <div className="p-3 text-xs font-semibold text-gray-400 text-center border-r border-gray-200">GMT+1</div>
          {days.map(day => (
            <div key={day} className="p-3 text-sm font-semibold text-gray-700 text-center border-r border-gray-200 last:border-0">
              {day}
            </div>
          ))}
        </div>

        {/* Time Grid */}
        <div className="flex-1 grid grid-cols-8 relative min-h-[800px]">
          {/* Time Labels Column */}
          <div className="border-r border-gray-200 bg-gray-50">
            {times.map(time => (
              <div key={time} className="h-20 border-b border-gray-100 text-xs text-gray-400 p-2 text-center">
                {time}
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {days.map((day, i) => (
            <div key={day} className="border-r border-gray-200 last:border-0 relative">
              {/* Background Lines */}
              {times.map(time => (
                <div key={`${day}-${time}`} className="h-20 border-b border-gray-100" />
              ))}

              {/* Blocks */}
              <div className="absolute inset-0 grid grid-rows-[repeat(12,80px)] p-1">
                {timetable.filter(t => t.day === day).map(block => (
                  <motion.div
                    key={block.id}
                    layoutId={block.id}
                    className={`rounded-lg p-2 text-xs flex flex-col justify-center shadow-sm cursor-pointer hover:brightness-95 transition-all ${
                      block.type === 'class' ? 'bg-gray-100 text-gray-700 border border-gray-200' :
                      block.type === 'study' ? 'bg-indigo-100 text-indigo-900 border border-indigo-200' :
                      'bg-orange-100 text-orange-900 border border-orange-200'
                    }`}
                    style={getBlockStyle(block)}
                    whileHover={{ scale: 1.02, zIndex: 10 }}
                  >
                    <div className="font-bold truncate">{block.title}</div>
                    <div className="opacity-75">{block.startTime} - {block.endTime}</div>
                    {block.type !== 'class' && (
                       <div className="mt-1 inline-flex items-center gap-1 opacity-75">
                         {block.type === 'study' ? <BookOpen size={10} /> : <History size={10} />}
                         <span className="capitalize">{block.type}</span>
                       </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Regenerate Modal */}
      <AnimatePresence>
        {showRegenerateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Smart Restructure</h3>
                <button onClick={() => setShowRegenerateModal(false)} className="text-gray-400 hover:text-gray-600">
                  <Settings size={20} />
                </button>
              </div>
              
              <p className="text-gray-500 mb-6">How should AI optimize your schedule?</p>
              
              <div className="space-y-3">
                {[
                  { title: "Prioritize upcoming exams", desc: "Focus heavily on Math Midterm" },
                  { title: "Focus on weak topics", desc: "More time for Physics & Calculus" },
                  { title: "Balanced approach", desc: "Mix of study and healthy breaks" }
                ].map((opt, i) => (
                  <button 
                    key={i}
                    disabled={loading}
                    onClick={() => handleRegenerate(opt.title)}
                    className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-bold text-gray-900">{opt.title}</div>
                      <div className="text-sm text-gray-500">{opt.desc}</div>
                    </div>
                    {loading ? <div className="w-4 h-4 bg-indigo-200 rounded-full animate-ping" /> : <ChevronRight className="text-gray-300 group-hover:text-indigo-600" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
