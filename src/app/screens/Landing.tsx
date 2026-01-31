import React from 'react';
import { useAppStore } from '../../store';
import { Button, Card, Badge } from '../ui/Base';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, TrendingUp, Shield, Zap, Upload } from 'lucide-react';

export const Landing = () => {
  const { navigate } = useAppStore();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-8 pb-20 md:pt-20 md:pb-32 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10">
            <Badge variant="success" className="px-3 py-1 text-sm bg-indigo-50 text-indigo-700 border border-indigo-100">
              New: AI-Powered Lesson Planning 🚀
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
              Your personal <span className="text-indigo-600">AI companion</span> for exam success.
            </h1>
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Upload your syllabus and let our AI organize your life. Get personalized lesson plans, quizzes, and instant doubt clearing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button size="lg" onClick={() => navigate('Signup')} className="group">
                Get started for free
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('Login')}>
                Log in existing account
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4 text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <CheckCircle size={16} className="text-green-500" />
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle size={16} className="text-green-500" />
                <span>No credit card required</span>
              </div>
            </div>
          </div>
          
          <div className="relative z-10">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop" 
                alt="Students studying" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <div className="text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-sm font-medium">AI Agent Active</span>
                  </div>
                  <p className="font-medium">"I've generated a revision plan for your Math Midterm next week."</p>
                </div>
              </div>
            </div>
            {/* Decor elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-100 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-100 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* Trending Topics */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="text-indigo-600" />
            <h2 className="text-2xl font-bold text-gray-900">Trending topics students are mastering now</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { title: 'Quadratic Equations', subject: 'Math', learners: '12k+' },
              { title: 'Organic Chemistry', subject: 'Chemistry', learners: '8k+' },
              { title: 'Arrays in Java', subject: 'CS', learners: '15k+' }
            ].map((topic, i) => (
              <Card key={i} className="p-5 hover:border-indigo-200 transition-colors bg-white">
                <div className="flex justify-between items-start mb-3">
                  <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-100">{topic.subject}</Badge>
                  <span className="text-xs text-gray-500 font-medium">{topic.learners} learning</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900">{topic.title}</h3>
                <div className="mt-4 flex items-center text-sm text-indigo-600 font-medium cursor-pointer group">
                  Start learning 
                  <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How ErudioAI works</h2>
            <p className="text-gray-600">Three simple steps to supercharge your exam preparation with personalized AI support.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Upload className="w-6 h-6 text-white" />, 
                color: "bg-blue-500",
                title: "1. Upload Syllabus", 
                desc: "Simply drop your syllabus PDF and school timetable. We extract everything instantly." 
              },
              { 
                icon: <Zap className="w-6 h-6 text-white" />, 
                color: "bg-orange-500",
                title: "2. Get Your Plan", 
                desc: "AI generates a perfect study schedule tailored to your exam dates and free time." 
              },
              { 
                icon: <Shield className="w-6 h-6 text-white" />, 
                color: "bg-green-500",
                title: "3. Learn & Revise", 
                desc: "Follow the plan, take quizzes, and let AI spot your weak areas for revision." 
              }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
                <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-gray-200`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};