import React, { useState } from 'react';
import { useAppStore } from '../../store';
import { Card, Button, Input, Badge } from '../ui/Base';
import { Upload, Calendar, Clock, CheckCircle, FileText, ArrowRight, ArrowLeft, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const UploadWizard = () => {
  const { navigate } = useAppStore();
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock State
  const [files, setFiles] = useState<string[]>([]);
  const [exams, setExams] = useState<{name: string, date: string, importance: string}[]>([
    { name: 'Math Midterm', date: '2024-05-15', importance: 'High' }
  ]);
  const [newExam, setNewExam] = useState({ name: '', date: '', importance: 'Medium' });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else handleGenerate();
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate('Dashboard');
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      navigate('TimetableSummary');
    }, 2500);
  };

  const handleFileUpload = () => {
    setFiles([...files, 'syllabus_math_2024.pdf']);
  };

  const addExam = () => {
    if (newExam.name) {
      setExams([...exams, newExam]);
      setNewExam({ name: '', date: '', importance: 'Medium' });
    }
  };

  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6 animate-pulse">
           <Loader2 size={32} className="text-indigo-600 animate-spin" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Creating your personalized plan...</h2>
        <p className="text-gray-500 max-w-md">
          Our AI is analyzing your syllabus, cross-referencing exam dates, and finding the best study slots for you.
        </p>
        <div className="mt-8 w-full max-w-md bg-gray-100 rounded-full h-2 overflow-hidden">
          <motion.div 
            className="h-full bg-indigo-600"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5 }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm font-medium text-gray-500 mb-2">
          <span>Step {step} of 4</span>
          <span>{['Syllabus', 'Calendar', 'Timetable', 'Availability'][step - 1]}</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full">
          <div 
            className="h-full bg-indigo-600 rounded-full transition-all duration-300" 
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <Card className="p-6 md:p-8 min-h-[400px] flex flex-col">
        <AnimatePresence mode="wait">
          
          {/* Step 1: Syllabus */}
          {step === 1 && (
            <motion.div 
              key="step1" 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <h2 className="text-2xl font-bold mb-2">Upload your syllabus</h2>
              <p className="text-gray-500 mb-6">Upload PDF files or images of your course syllabus.</p>

              <div 
                className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-50 hover:border-indigo-400 transition-colors"
                onClick={handleFileUpload}
              >
                <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mb-4 text-indigo-600">
                  <Upload size={24} />
                </div>
                <p className="font-medium text-gray-900">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500 mt-1">PDF, PNG, JPG (max 10MB)</p>
              </div>

              {files.length > 0 && (
                <div className="mt-6 space-y-2">
                  {files.map((file, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="flex items-center gap-3">
                        <FileText size={20} className="text-indigo-600" />
                        <span className="text-sm font-medium">{file}</span>
                      </div>
                      <button onClick={() => setFiles(files.filter(f => f !== file))} className="text-gray-400 hover:text-red-500">
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Step 2: Calendar */}
          {step === 2 && (
            <motion.div 
              key="step2" 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <h2 className="text-2xl font-bold mb-2">Academic Calendar</h2>
              <p className="text-gray-500 mb-6">Add your key exam dates so we can plan backwards.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="md:col-span-1">
                  <label className="text-sm font-medium mb-1 block">Exam Name</label>
                  <Input value={newExam.name} onChange={e => setNewExam({...newExam, name: e.target.value})} placeholder="e.g. Finals" />
                </div>
                <div>
                   <label className="text-sm font-medium mb-1 block">Date</label>
                   <Input type="date" value={newExam.date} onChange={e => setNewExam({...newExam, date: e.target.value})} />
                </div>
                <div className="flex items-end">
                  <Button onClick={addExam} className="w-full" disabled={!newExam.name}>Add Exam</Button>
                </div>
              </div>

              <div className="space-y-3">
                {exams.map((exam, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                    <div>
                      <div className="font-bold text-gray-900">{exam.name}</div>
                      <div className="text-sm text-gray-500">{exam.date || 'Date not set'} • {exam.importance} Priority</div>
                    </div>
                    <Badge variant="warning">{exam.importance}</Badge>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Timetable */}
          {step === 3 && (
            <motion.div 
              key="step3" 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <h2 className="text-2xl font-bold mb-2">School Timetable</h2>
              <p className="text-gray-500 mb-6">When are you in class? We'll plan study time around this.</p>
              
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-4 text-center">
                 <p className="text-sm text-gray-600 mb-4">Interactive Grid Placeholder (Tap to toggle busy/free)</p>
                 <div className="grid grid-cols-6 gap-2 text-xs">
                    <div className="col-span-1"></div>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(d => <div key={d} className="font-bold">{d}</div>)}
                    
                    {['9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm'].map((time, i) => (
                      <React.Fragment key={time}>
                        <div className="text-gray-400 py-2">{time}</div>
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, j) => (
                          <div 
                            key={`${d}-${time}`} 
                            className={`rounded border h-8 cursor-pointer transition-colors ${
                              // Mock some busy slots
                              (j < 3 && i < 4) ? 'bg-red-100 border-red-200' : 'bg-white border-gray-200 hover:bg-green-50'
                            }`}
                          ></div>
                        ))}
                      </React.Fragment>
                    ))}
                 </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Availability */}
          {step === 4 && (
            <motion.div 
              key="step4" 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="flex-1"
            >
              <h2 className="text-2xl font-bold mb-2">Study Preferences</h2>
              <p className="text-gray-500 mb-6">How much time can you dedicate to self-study?</p>

              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium block mb-2">Weekday Study Hours</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(h => (
                      <button key={h} className={`px-4 py-2 rounded-lg border ${h===2 ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-gray-200 text-gray-700'}`}>
                        {h}h
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium block mb-2">Weekend Study Hours</label>
                  <div className="flex gap-2">
                    {[2, 4, 6, 8].map(h => (
                      <button key={h} className={`px-4 py-2 rounded-lg border ${h===4 ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-gray-200 text-gray-700'}`}>
                        {h}h
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded" defaultChecked />
                    <span className="text-gray-700">No study after 10 PM</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded" />
                    <span className="text-gray-700">Keep Sundays free</span>
                  </label>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
          <Button variant="ghost" onClick={handleBack}>
             {step === 1 ? 'Cancel' : 'Back'}
          </Button>
          <Button onClick={handleNext}>
             {step === 4 ? 'Generate Plan' : 'Next'}
             {step < 4 && <ArrowRight size={18} className="ml-2" />}
          </Button>
        </div>
      </Card>
    </div>
  );
};
