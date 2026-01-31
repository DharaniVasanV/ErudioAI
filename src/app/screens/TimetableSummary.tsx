import React from 'react';
import { useAppStore } from '../../store';
import { Card, Button, Badge } from '../ui/Base';
import { Calendar, BookOpen, ArrowRight, RefreshCw, Layers } from 'lucide-react';

export const TimetableSummary = () => {
  const { navigate, subjects } = useAppStore();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">Your Study Plan Ready! 🎉</h1>
           <p className="text-gray-500">We've mapped out everything until your Math Midterm.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('Dashboard')}>Later</Button>
          <Button onClick={() => navigate('Timetable')}>View Full Schedule</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Lesson Plan Preview */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg flex items-center gap-2">
              <Layers size={20} className="text-indigo-600" />
              Topic Roadmap
            </h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('Lessons')}>View all</Button>
          </div>
          
          <div className="space-y-4">
            {subjects.slice(0, 2).map((sub) => (
              <div key={sub.id}>
                <div className="text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider">{sub.name}</div>
                <div className="space-y-2">
                  {sub.topics.slice(0, 2).map((topic, i) => (
                    <div key={topic.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div>
                        <div className="font-medium text-gray-900">{topic.name}</div>
                        <div className="text-xs text-gray-500">Target: May {10 + i}</div>
                      </div>
                      <Badge variant={topic.importance === 'high' ? 'warning' : 'default'}>
                        {topic.importance}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Timetable Preview */}
        <Card className="p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg flex items-center gap-2">
              <Calendar size={20} className="text-indigo-600" />
              This Week's Snapshot
            </h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('Timetable')}>Full view</Button>
          </div>

          <div className="flex-1 bg-gray-50 rounded-lg p-4 border border-gray-200">
             {/* Mock mini timetable */}
             <div className="space-y-3">
               {['Mon', 'Tue', 'Wed'].map((day) => (
                 <div key={day} className="flex gap-3">
                   <div className="w-10 font-bold text-gray-400 pt-2">{day}</div>
                   <div className="flex-1 space-y-2">
                      <div className="bg-white p-2 rounded shadow-sm border border-gray-100 text-sm">
                        <span className="text-gray-400 text-xs block">09:00 - 10:00</span>
                        Class: Math
                      </div>
                      <div className="bg-indigo-100 p-2 rounded shadow-sm border border-indigo-200 text-sm text-indigo-900">
                        <span className="text-indigo-400 text-xs block">17:00 - 18:00</span>
                        Study: Quadratic Eq.
                      </div>
                   </div>
                 </div>
               ))}
             </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Button variant="outline" className="w-full" onClick={() => navigate('Timetable')}>
              <RefreshCw size={16} className="mr-2" />
              Restructure with AI
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
