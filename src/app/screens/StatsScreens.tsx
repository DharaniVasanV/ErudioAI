import React from 'react';
import { useAppStore } from '../../store';
import { Card, Button, Badge } from '../ui/Base';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { HistoryItem } from '../mockData';
import { MessageSquare, Play, PenTool, RefreshCw } from 'lucide-react';

export const HistoryScreen = () => {
    const { history } = useAppStore();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Your Learning History</h1>
            <div className="space-y-3">
                {history.map((item) => (
                    <Card key={item.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
                                {item.type === 'chat' && <MessageSquare size={20} />}
                                {item.type === 'quiz' && <PenTool size={20} />}
                                {item.type === 'video' && <Play size={20} />}
                                {item.type === 'revision' && <RefreshCw size={20} />}
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">{item.title}</h3>
                                <p className="text-xs text-gray-500">{new Date(item.timestamp).toLocaleString()}</p>
                            </div>
                        </div>
                        <Badge>{item.type}</Badge>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export const Analytics = () => {
    const data = [
        { name: 'Mon', hours: 2 },
        { name: 'Tue', hours: 3.5 },
        { name: 'Wed', hours: 1.5 },
        { name: 'Thu', hours: 4 },
        { name: 'Fri', hours: 2.5 },
        { name: 'Sat', hours: 5 },
        { name: 'Sun', hours: 4 },
    ];

    const pieData = [
        { name: 'Mastered', value: 30, color: '#22c55e' },
        { name: 'In Progress', value: 50, color: '#f59e0b' },
        { name: 'Not Started', value: 20, color: '#e5e7eb' },
    ];

    return (
        <div className="space-y-6">
             <h1 className="text-2xl font-bold">Your Progress</h1>

             <div className="grid md:grid-cols-2 gap-6">
                 <Card className="p-6">
                     <h3 className="font-bold mb-4">Study Hours (This Week)</h3>
                     <div className="h-64">
                         <ResponsiveContainer width="100%" height="100%">
                             <BarChart data={data}>
                                 <XAxis dataKey="name" fontSize={12} stroke="#9ca3af" />
                                 <YAxis fontSize={12} stroke="#9ca3af" />
                                 <Tooltip />
                                 <Bar dataKey="hours" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                             </BarChart>
                         </ResponsiveContainer>
                     </div>
                 </Card>

                 <Card className="p-6">
                     <h3 className="font-bold mb-4">Topic Mastery</h3>
                     <div className="h-64">
                         <ResponsiveContainer width="100%" height="100%">
                             <PieChart>
                                 <Pie 
                                    data={pieData} 
                                    innerRadius={60} 
                                    outerRadius={80} 
                                    paddingAngle={5} 
                                    dataKey="value"
                                 >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                 </Pie>
                                 <Tooltip />
                             </PieChart>
                         </ResponsiveContainer>
                     </div>
                     <div className="flex justify-center gap-4 text-sm">
                        {pieData.map(d => (
                            <div key={d.name} className="flex items-center gap-1">
                                <div className="w-3 h-3 rounded-full" style={{backgroundColor: d.color}} />
                                {d.name}
                            </div>
                        ))}
                     </div>
                 </Card>
             </div>

             <Card className="p-6">
                 <h3 className="font-bold mb-4">Readiness Prediction</h3>
                 <div className="space-y-4">
                     {[
                         { exam: 'Math Midterm', ready: 75, date: '5 days' },
                         { exam: 'Physics Quiz', ready: 45, date: '12 days' },
                         { exam: 'CS Final', ready: 90, date: '1 month' }
                     ].map(item => (
                         <div key={item.exam}>
                             <div className="flex justify-between mb-1">
                                 <span className="font-medium text-gray-900">{item.exam}</span>
                                 <span className="text-gray-500 text-sm">Exam in {item.date}</span>
                             </div>
                             <div className="w-full bg-gray-100 rounded-full h-2.5">
                                 <div 
                                    className={`h-2.5 rounded-full ${item.ready > 70 ? 'bg-green-500' : item.ready > 40 ? 'bg-orange-500' : 'bg-red-500'}`} 
                                    style={{ width: `${item.ready}%` }}
                                 ></div>
                             </div>
                             <div className="text-right text-xs text-gray-500 mt-1">{item.ready}% Ready</div>
                         </div>
                     ))}
                 </div>
             </Card>
        </div>
    );
};
