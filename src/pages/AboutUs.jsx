import React from 'react';
import { Users, Target, Award } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">Our Story</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Empowering travelers with power and connectivity, one beach at a time.</p>
      </div>

      <div className="glass-panel p-8 md:p-12 flex flex-col md:flex-row gap-12 rounded-3xl auto-rows-auto">
        <div className="flex-1 md:w-1/2">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-6 pb-4 border-b border-slate-200 dark:border-slate-700/50">Who We Are</h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
            <p>
              Welcome to Swan Seaside Tech! We are passionate about creating seamless, beautiful, and secure online shopping experiences. Our journey started with a simple idea: to make high-quality products accessible to everyone while maintaining an uncompromising standard of design and usability.
            </p>
            <p>
              Whether you're browsing the latest trends or searching for a specific item, we strive to make your journey extraordinary. We believe that an online store should be more than just a catalog; it should be an experience.
            </p>
          </div>
        </div>

        <div className="flex-1 md:w-1/2 flex flex-col gap-6 justify-center">
          <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/50 dark:hover:bg-slate-800/50 transition-colors">
            <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded-xl shrink-0">
              <Users className="text-amber-500 w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Customer First</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Everything we design is centered around our users' needs.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/50 dark:hover:bg-slate-800/50 transition-colors">
            <div className="bg-sky-100 dark:bg-sky-900/30 p-3 rounded-xl shrink-0">
              <Target className="text-sky-500 w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Precision</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">We pay attention to every detail, from pixels to packaging.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/50 dark:hover:bg-slate-800/50 transition-colors">
            <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-xl shrink-0">
              <Award className="text-emerald-500 w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Excellence</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">We only deliver the best quality products and services.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
