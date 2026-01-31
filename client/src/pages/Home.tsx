import amanImage from './amanimage.jpg';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Mail, Linkedin, Youtube, ExternalLink, Sun, Moon, ArrowRight, Code2, Brain, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Design Philosophy: Dark Luxury with Gradient Depth
 * - Premium dark navy background (#0f1419)
 * - Electric purple (#a855f7) and neon pink (#ec4899) accents
 * - Glassmorphic cards with backdrop blur
 * - Smooth animations and hover effects
 * - Typography: Sora (display) + Inter (body) + Space Mono (technical)
 */

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(progress);

      // Update active section
      const sections = ['home', 'expertise', 'experience', 'resources', 'programs', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top < 200) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const expertiseData = [
    {
      title: 'Data Structures & Algorithms',
      description: 'Building strong problem-solving ability through structured thinking',
      skills: ['Arrays & Strings', 'Trees & Graphs', 'Dynamic Programming', 'Complexity Analysis'],
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Programming Foundations',
      description: 'Strengthening logic, syntax clarity, and core programming mindset',
      skills: ['C/C++/Java', 'OOP Concepts', 'Memory Management', 'Debugging'],
      icon: Code2,
      color: 'from-pink-500 to-red-500',
    },
    {
      title: 'Problem Solving',
      description: 'Training the mind to approach problems systematically',
      skills: ['Pattern Recognition', 'Edge Cases', 'Optimization', 'Critical Thinking'],
      icon: Zap,
      color: 'from-cyan-500 to-purple-500',
    },
  ];

  const experiences = [
    { 
      title: 'Technical Trainer', 
      company: 'Chandigarh University', 
      period: 'July 2025 - Present', 
      type: 'Full Time',
      description: 'Leading technical training programs and mentoring students'
    },
    { 
      title: 'Senior Technical Trainer', 
      company: 'Six Phrase (Veranda Group)', 
      period: 'Jan 2025 – July 2025', 
      type: 'Full Time',
      description: 'Senior role in technical education and curriculum development'
    },
    { 
      title: 'Software Developer', 
      company: 'Outscal', 
      period: 'Jan 2024 – Dec 2024', 
      type: 'Full Time',
      description: 'Full-stack development and technical content creation'
    },
  ];

  const youtubeVideos = [
    { title: 'DSA Fundamentals - Complete Guide for Beginners', views: '50K', duration: '24:31', url: 'https://youtube.com' },
    { title: 'C Programming Basics - From Zero to Hero', views: '75K', duration: '42:04', url: 'https://youtube.com' },
    { title: 'Problem Solving Sessions - Live Coding', views: '30K', duration: '1:15:22', url: 'https://youtube.com' },
    { title: 'Recursion Master Class - Everything Explained', views: '60K', duration: '38:45', url: 'https://youtube.com' },
    { title: 'Arrays & Strings - Interview Questions', views: '45K', duration: '52:18', url: 'https://youtube.com' },
  ];

  const courses = [
    { name: 'Complete DSA Bootcamp', price: '₹4,999', duration: '3 months', students: '500+' },
    { name: 'C/C++ Mastery Program', price: '₹2,999', duration: '2 months', students: '350+' },
    { name: 'Interview Preparation Bundle', price: '₹6,999', duration: '4 months', students: '400+' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-lg font-bold text-white">Aman Kumar</div>
                <div className="text-xs text-gray-400">Technical Mentor</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {['expertise', 'experience', 'resources', 'programs'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize text-sm font-medium transition-colors ${
                    activeSection === item
                      ? 'text-purple-400'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="hidden sm:block px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                Connect
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 border-t border-white/10">
              {['expertise', 'experience', 'resources', 'programs', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors capitalize"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 opacity-50"
          style={{
            backgroundImage: 'url(/images/hero-bg-1.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background z-1" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-slide-up">
              <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
                <span className="text-sm font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  ✨ Available for Mentorship
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                <span className="block text-white">Aman Kumar</span>
                <span className="gradient-text">Technical Mentor</span>
              </h1>

              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                I don't just teach code — I train minds to think logically, solve problems confidently, and build strong foundations that last throughout a software career.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection('resources')}
                  className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  Free Lectures <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-3 rounded-lg border border-white/20 text-white font-medium hover:bg-white/10 transition-all"
                >
                  Get in Touch
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative hidden md:block">
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-3xl animate-float" />
                <div className="relative glass-card-dark p-2 rounded-2xl overflow-hidden">
                  <img
                    src={amanImage}
                    alt="Aman Kumar"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Areas of Expertise</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Domains in which I actively teach, mentor, and help students build long-term technical strength
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {expertiseData.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group glass-card-dark p-8 hover-lift animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon size={28} className="text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                  <p className="text-gray-400 mb-6">{item.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-gray-300 border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional Journey</h2>
            <p className="text-gray-400 text-lg">A continuous journey of teaching, mentoring, and professional growth</p>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="glass-card-dark p-8 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                    <p className="text-purple-400 font-medium mb-2">{exp.company}</p>
                    <p className="text-gray-400 mb-3">{exp.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span>{exp.period}</span>
                      <span>•</span>
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">{exp.type}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Resources */}
      <section id="resources" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Free Learning Resources</h2>
            <p className="text-gray-400 text-lg">Access my YouTube channel for free tutorials and lectures</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {youtubeVideos.map((video, index) => (
              <a
                key={index}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-card-dark overflow-hidden hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative aspect-video bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
                  <Youtube size={48} className="text-white/80 group-hover:text-white transition-colors relative z-10" />
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/80 text-xs font-medium text-white">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-white mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
                    {video.title}
                  </h4>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Youtube size={14} />
                    <span>{video.views} views</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Paid Courses */}
      <section id="programs" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Structured Learning Programs</h2>
            <p className="text-gray-400 text-lg">Guided, in-depth learning programs focused on fundamentals and confidence building</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div
                key={index}
                className="glass-card-dark p-8 hover-lift animate-fade-in flex flex-col"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-6">
                  <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/50 text-xs font-bold text-purple-400 mb-4">
                    PREMIUM
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4">{course.name}</h4>
                </div>

                <div className="mb-6">
                  <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-4">
                    {course.price}
                  </div>
                  <div className="space-y-2 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <span>⏱️</span>
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>👥</span>
                      <span>{course.students} students</span>
                    </div>
                  </div>
                </div>

                <button className="mt-auto px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                  Enroll Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: '5+', label: 'Years Teaching' },
              { number: '1000+', label: 'Students Mentored' },
              { number: 'Multiple', label: 'Institutions' },
            ].map((stat, index) => (
              <div
                key={index}
                className="glass-card-dark p-8 text-center hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 relative">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h2>
          <p className="text-gray-400 text-lg mb-12">Ready to start your learning journey? Let's connect!</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="mailto:aman@example.com"
              className="px-8 py-4 rounded-lg glass-card-dark border border-white/20 text-white font-medium hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center justify-center gap-3"
            >
              <Mail size={20} />
              Email Me
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-lg glass-card-dark border border-white/20 text-white font-medium hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center justify-center gap-3"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>

          <div className="glass-card-dark p-8 border-t border-white/10">
            <p className="text-gray-400">
              B.Tech from <span className="font-bold text-white">Delhi Technological University (DTU)</span>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4 text-center text-gray-500 text-sm">
        <p>© 2025 Aman Kumar. All rights reserved. | Crafted with excellence</p>
      </footer>
    </div>
  );
}
