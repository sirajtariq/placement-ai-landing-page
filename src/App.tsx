/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  BrainCircuit, 
  GraduationCap, 
  Sparkles, 
  MousePointerClick, 
  UserPlus, 
  MessageSquareText, 
  Compass, 
  Map,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';

const EXTERNAL_PORTAL_URL = "https://placement-ai-three.vercel.app/";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-transparent selection:text-transparent overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="p-2 rounded-xl text-white">
              <img src="favicon.png" alt="Favicon" width="35" height="35" />
              {/* <BrainCircuit size={24} /> */}
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Placement-AI
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('about')} className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">About</button>
            <button onClick={() => scrollToSection('features')} className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Features</button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">How it Works</button>
            <a 
              href={EXTERNAL_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2"
            >
              Portal <ArrowRight size={16} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-600 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 px-4 py-4 shadow-lg absolute w-full"
          >
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('about')} className="text-left text-slate-600 font-medium py-2">About</button>
              <button onClick={() => scrollToSection('features')} className="text-left text-slate-600 font-medium py-2">Features</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-left text-slate-600 font-medium py-2">How it Works</button>
              <a 
                href={EXTERNAL_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-indigo-600 text-white px-5 py-3 rounded-xl font-medium text-center flex items-center justify-center gap-2"
              >
                Go to Portal <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] opacity-30 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 blur-[100px] rounded-full mix-blend-multiply" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-medium mb-6">
              <Sparkles size={16} />
              <span>The future of career guidance</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Placement-AI</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl md:text-2xl text-slate-600 mb-4 font-medium">
              AI-powered career counseling and university placement platform
            </motion.p>
            
            <motion.p variants={fadeIn} className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto">
              Placement-AI connects students with universities and provides personalized career counseling using advanced AI.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={EXTERNAL_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Get Started <ArrowRight size={20} />
              </a>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                Learn More
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Bridging the Gap</h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-slate-600 leading-relaxed">
              Placement-AI is an intelligent platform that bridges the gap between students and universities. It helps students explore career paths, receive AI-driven counseling, and make informed decisions about their future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Everything you need to make the right choice for your academic and professional future.</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {/* Feature 1 */}
            <motion.div variants={fadeIn} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                <BrainCircuit size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">AI Career Counseling</h3>
              <p className="text-slate-600">Advanced algorithms analyze your strengths and interests to suggest the perfect career paths.</p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div variants={fadeIn} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-6">
                <GraduationCap size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">University Matching</h3>
              <p className="text-slate-600">Find institutions that align with your academic profile, budget, and career goals.</p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div variants={fadeIn} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                <Compass size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Personalized Recs</h3>
              <p className="text-slate-600">Get tailored recommendations for courses, extracurriculars, and skill development.</p>
            </motion.div>

            {/* Feature 4 */}
            <motion.div variants={fadeIn} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                <MousePointerClick size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Easy-to-use Interface</h3>
              <p className="text-slate-600">Navigate your career journey through a clean, intuitive, and distraction-free dashboard.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Four simple steps to discover your ideal career and university.</p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10"
            >
              {/* Step 1 */}
              <motion.div variants={fadeIn} className="text-center">
                <div className="w-20 h-20 mx-auto bg-white border-4 border-indigo-100 rounded-full flex items-center justify-center text-indigo-600 shadow-sm mb-6 relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold border-4 border-white">1</div>
                  <UserPlus size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">Sign up</h3>
                <p className="text-slate-600">Create your free account in seconds.</p>
              </motion.div>

              {/* Step 2 */}
              <motion.div variants={fadeIn} className="text-center">
                <div className="w-20 h-20 mx-auto bg-white border-4 border-purple-100 rounded-full flex items-center justify-center text-purple-600 shadow-sm mb-6 relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold border-4 border-white">2</div>
                  <MessageSquareText size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">Answer questions</h3>
                <p className="text-slate-600">Tell us about your interests and academic background.</p>
              </motion.div>

              {/* Step 3 */}
              <motion.div variants={fadeIn} className="text-center">
                <div className="w-20 h-20 mx-auto bg-white border-4 border-blue-100 rounded-full flex items-center justify-center text-blue-600 shadow-sm mb-6 relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold border-4 border-white">3</div>
                  <BrainCircuit size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">Get AI guidance</h3>
                <p className="text-slate-600">Receive personalized career path recommendations.</p>
              </motion.div>

              {/* Step 4 */}
              <motion.div variants={fadeIn} className="text-center">
                <div className="w-20 h-20 mx-auto bg-white border-4 border-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-sm mb-6 relative">
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold border-4 border-white">4</div>
                  <Map size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">Explore options</h3>
                <p className="text-slate-600">Discover matched universities and programs.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/50 to-purple-900/50"></div>
        
        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Start Your Career Journey Today</h2>
            <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
              Join thousands of students who have found their perfect university and career path with Placement-AI.
            </p>
            <a 
              href={EXTERNAL_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-indigo-900 hover:bg-indigo-50 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              Go to AI Portal <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg text-white">
              <img src="favicon.png" alt="Favicon" width="35" height="35" />
              {/* <BrainCircuit size={20} /> */}
            </div>
            <span className="text-lg font-bold text-slate-900">
              Placement-AI
            </span>
          </div>
          
          <div className="text-slate-500 text-sm">
            &copy; 2026 Placement-AI. All rights reserved.
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

