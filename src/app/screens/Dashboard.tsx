import React from 'react';
import { useAppStore } from '../../store';
import { Card, Button, Badge } from '../ui/Base';
import { MessageSquare, Upload, Clock, ChevronRight, Play, PenTool, BookOpen, Flame, Calendar, RefreshCw } from 'lucide-react';
import { TRENDING_TOPICS } from '../mockData';

export const Dashboard = () => {
  const { user, history, navigate, startChat } = useAppStore();

  const handleNewChat = () => {
    const chatId = startChat();
    navigate('Chat', { chatId });
  };

  const getHistoryIcon = (type: string) => {
    switch (type) {
      case 'chat': return <MessageSquare size={16} />;
      case 'quiz': return <PenTool size={16} />;
      case 'video': return <Play size={16} />;
      case 'revision': return <RefreshCw size={16} />;
      default: return <BookOpen size={16} />;
    }
  };

  const handleHistoryClick = (item: any) => {
    switch(item.type) {
      case 'chat': navigate('Chat', { topicId: item.topicId }); break;
      case 'quiz': navigate('QuizResult', { topicId: item.topicId, score: 80 }); break; // Mock nav
      case 'video': navigate('RemedialVideo', { topicId: item.topicId }); break;
      case 'revision': navigate('RevisionMode', { topicId: item.topicId }); break;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Greeting & Quick Actions */}
      <section>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          Hello, {user?.name.split(' ')[0]}! 👋
        </h1>
        
        <div className="grid md:grid-cols-2 gap-4">
          <Card 
            className="p-6 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white border-none hover:shadow-lg hover:shadow-indigo-200 transition-all cursor-pointer"
            onClick={handleNewChat}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">New AI Chat</h3>
                <p className="text-indigo-100 text-sm">Ask doubts, generate questions, or explain any concept.</p>
              </div>
              <div className="bg-white/20 p-3 rounded-lg">
                <MessageSquare size={24} className="text-white" />
              </div>
            </div>
          </Card>

          <Card 
            className="p-6 bg-white hover:border-indigo-300 transition-colors cursor-pointer group"
            onClick={() => navigate('UploadWizard')}
          >
             <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1 text-gray-900">Upload & Setup</h3>
                <p className="text-gray-500 text-sm">Add your syllabus, academic calendar, and timetable.</p>
              </div>
              <div className="bg-gray-100 p-3 rounded-lg group-hover:bg-indigo-50 transition-colors">
                <Upload size={24} className="text-gray-600 group-hover:text-indigo-600" />
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Recent Studies */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Clock size={20} className="text-gray-400" />
            Your recent studies
          </h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('History')}>View all</Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {history.slice(0, 4).map((item) => (
            <Card 
              key={item.id} 
              className="p-4 hover:border-indigo-300 cursor-pointer transition-colors"
              onClick={() => handleHistoryClick(item)}
            >
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="outline" className="capitalize flex items-center gap-1">
                  {getHistoryIcon(item.type)}
                  {item.type}
                </Badge>
                <span className="text-xs text-gray-400 ml-auto">
                   {new Date(item.timestamp).toLocaleDateString()}
                </span>
              </div>
              <h4 className="font-medium text-gray-900 line-clamp-2 min-h-[3rem]">
                {item.title}
              </h4>
            </Card>
          ))}
        </div>
      </section>

      {/* Two Column Layout for the rest */}
      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Left Column (2/3) */}
        <div className="md:col-span-2 space-y-8">
          
          {/* Today's Plan */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Today's Plan</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate('Timetable')}>Full timetable</Button>
            </div>
            <Card className="divide-y divide-gray-100">
              {[
                { time: '17:00 – 18:00', subject: 'Math', topic: 'Derivatives', status: 'In progress' },
                { time: '18:30 – 19:00', subject: 'Physics', topic: 'Kinematics', status: 'Pending' }
              ].map((task, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-medium text-gray-500 w-24">{task.time}</div>
                    <div>
                      <div className="font-semibold text-gray-900">{task.subject}</div>
                      <div className="text-sm text-gray-600">{task.topic}</div>
                    </div>
                  </div>
                  <Badge variant={task.status === 'In progress' ? 'success' : 'default'}>
                    {task.status}
                  </Badge>
                </div>
              ))}
              <div className="p-2 text-center">
                 <Button variant="ghost" size="sm" className="w-full text-gray-500">View more tasks</Button>
              </div>
            </Card>
          </section>

          {/* Trending Topics */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Trending topics</h2>
            <div className="flex flex-wrap gap-3">
              {TRENDING_TOPICS.map((topic) => (
                <div 
                  key={topic.id}
                  onClick={() => navigate('Lessons')} // Just navigating to lessons generally for prototype
                  className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-indigo-300 hover:text-indigo-600 cursor-pointer transition-colors"
                >
                  {topic.title}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column (1/3) */}
        <div className="space-y-6">
          {/* Streak & Stats */}
          <Card className="p-5 bg-gradient-to-br from-orange-50 to-white border-orange-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                <Flame size={20} fill="currentColor" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">12 Day Streak</div>
                <div className="text-xs text-gray-500">Keep it up!</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Next Exam</span>
                <span className="font-medium text-gray-900">Math Midterm</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <div className="text-xs text-right text-gray-500">In 5 days</div>
            </div>
          </Card>

          {/* Weekly Reminder */}
          <Card className="p-5 bg-indigo-900 text-white relative overflow-hidden">
             <div className="relative z-10">
               <h3 className="font-bold text-lg mb-2">Weekly Revision</h3>
               <p className="text-indigo-200 text-sm mb-4">You have 3 topics from last week to review.</p>
               <Button size="sm" className="bg-white text-indigo-900 hover:bg-indigo-50 border-none w-full" onClick={() => navigate('RevisionMode', { topicId: 'math-1'})}>
                 Start Session
               </Button>
             </div>
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <RefreshCw size={80} />
             </div>
          </Card>
        </div>

      </div>
    </div>
  );
};
