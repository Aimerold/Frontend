/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, FormEvent } from 'react';
import { submitProjectRequest } from './services/api';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Laptop, 
  Megaphone, 
  MessageSquare, 
  GitGraph, 
  X, 
  CheckCircle2,
  ChevronRight,
  Github,
  Linkedin,
  Twitter,
  ArrowUp,
  ExternalLink,
  Menu,
  Moon,
  Sun,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GitHubStats } from './components/GitHubStats';

// --- Types ---
interface Project {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: {
    technologies: string[];
    challenges: string;
    features: string[];
  };
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  reason: string;
}

// --- Components ---

const Toast = ({ message, onClose }: { message: string; onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 50 }}
    className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-[#2ecc71] text-white px-6 py-4 rounded-2xl shadow-2xl"
  >
    <CheckCircle2 className="w-6 h-6" />
    <p className="font-bold">{message}</p>
    <button onClick={onClose} className="ml-4 hover:opacity-70">
      <X size={18} />
    </button>
  </motion.div>
);

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  onSubmit,
  isDarkMode
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  onSubmit: (data: FormData) => void;
  isDarkMode: boolean;
}) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    reason: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ firstName: '', lastName: '', email: '', reason: '' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 50 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className={`relative w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className={`text-2xl font-bold transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>{title}</h3>
            <button onClick={onClose} className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}>
              <X size={24} className={isDarkMode ? 'text-slate-400' : 'text-gray-500'} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className={`text-sm font-bold transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-700'}`}>First Name</label>
                <input 
                  required
                  type="text"
                  className={`w-full px-4 py-3 rounded-xl border transition-all outline-none focus:ring-2 focus:ring-[#2ecc71] ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-gray-200 text-[#34495e]'}`}
                  value={formData.firstName}
                  onChange={e => setFormData({...formData, firstName: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className={`text-sm font-bold transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-700'}`}>Last Name</label>
                <input 
                  required
                  type="text"
                  className={`w-full px-4 py-3 rounded-xl border transition-all outline-none focus:ring-2 focus:ring-[#2ecc71] ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-gray-200 text-[#34495e]'}`}
                  value={formData.lastName}
                  onChange={e => setFormData({...formData, lastName: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className={`text-sm font-bold transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-700'}`}>Email Address</label>
              <input 
                required
                type="email"
                className={`w-full px-4 py-3 rounded-xl border transition-all outline-none focus:ring-2 focus:ring-[#2ecc71] ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-gray-200 text-[#34495e]'}`}
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className={`text-sm font-bold transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-700'}`}>Reason / Why this project?</label>
              <textarea 
                required
                rows={4}
                className={`w-full px-4 py-3 rounded-xl border transition-all outline-none resize-none focus:ring-2 focus:ring-[#2ecc71] ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-gray-200 text-[#34495e]'}`}
                value={formData.reason}
                onChange={e => setFormData({...formData, reason: e.target.value})}
              />
            </div>
            <button 
              type="submit"
              className="w-full py-4 bg-[#34495e] text-white font-bold rounded-xl hover:bg-[#2ecc71] hover:shadow-[0_0_15px_#2ecc71] transition-all duration-300"
            >
              Submit Request
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectDetailModal = ({ 
  project, 
  onClose, 
  isDarkMode 
}: { 
  project: Project | null; 
  onClose: () => void; 
  isDarkMode: boolean;
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 50 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className={`relative w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}
      >
        <div className="max-h-[90vh] overflow-y-auto">
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${isDarkMode ? 'bg-slate-800' : 'bg-[#f8f9fa]'}`}>
                  {React.cloneElement(project.icon as React.ReactElement, { className: `w-6 h-6 ${isDarkMode ? 'text-[#2ecc71]' : 'text-[#34495e]'}` })}
                </div>
                <h3 className={`text-2xl font-bold transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>{project.title}</h3>
              </div>
              <button onClick={onClose} className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}>
                <X size={24} className={isDarkMode ? 'text-slate-400' : 'text-gray-500'} />
              </button>
            </div>

            <div className="space-y-8">
              <section className="space-y-3">
                <h4 className={`text-lg font-black flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>
                  <div className="w-1.5 h-5 bg-[#2ecc71] rounded-full"></div>
                  Key Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.details.features.map((feature, i) => (
                    <li key={i} className={`flex items-start gap-2 text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                      <CheckCircle2 size={16} className="text-[#2ecc71] mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-3">
                <h4 className={`text-lg font-black flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>
                  <div className="w-1.5 h-5 bg-[#2ecc71] rounded-full"></div>
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.details.technologies.map((tech, i) => (
                    <span key={i} className={`px-3 py-1.5 rounded-xl text-xs font-bold ${isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-[#f8f9fa] text-[#34495e]'}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                <h4 className={`text-lg font-black flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>
                  <div className="w-1.5 h-5 bg-[#2ecc71] rounded-full"></div>
                  Challenges Faced
                </h4>
                <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                  {project.details.challenges}
                </p>
              </section>

              <div className="pt-4 flex gap-4">
                <button 
                  onClick={onClose}
                  className={`flex-1 py-4 font-bold rounded-2xl transition-all ${isDarkMode ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-[#34495e] text-white hover:bg-[#2ecc71]'}`}
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved !== null ? JSON.parse(saved) : false;
  });
  const [modalState, setModalState] = useState<{ isOpen: boolean; title: string } | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const projects: Project[] = [
    {
      id: 'classhub',
      title: 'ClassHub',
      description: 'School/University management system. Features: attendances, post courses, admin/teacher/student panels.',
      icon: <Laptop className="w-8 h-8 text-[#34495e]" />,
      details: {
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Express'],
        features: [
          'Role-based access control (Admin, Teacher, Student)',
          'Real-time attendance tracking',
          'Course material management',
          'Interactive student dashboard',
          'Automated grading system'
        ],
        challenges: 'Managing complex database relationships between students, courses, and attendance records while ensuring high performance for real-time updates.'
      }
    },
    {
      id: 'servicehub',
      title: 'ServiceHub',
      description: 'Real-time job posting and job seeking platform designed for modern workforce connectivity.',
      icon: <Megaphone className="w-8 h-8 text-[#34495e]" />,
      details: {
        technologies: ['Next.js', 'Firebase', 'TypeScript', 'Framer Motion'],
        features: [
          'Real-time job notifications',
          'Advanced search and filtering',
          'In-app messaging system',
          'User profile verification',
          'Secure payment integration'
        ],
        challenges: 'Implementing a scalable real-time notification system that handles thousands of concurrent users without significant latency.'
      }
    },
    {
      id: 'commux',
      title: 'CommuX',
      description: 'Simple social media communication platform focused on effective networking.',
      icon: <MessageSquare className="w-8 h-8 text-[#34495e]" />,
      details: {
        technologies: ['React', 'Socket.io', 'MongoDB', 'Node.js'],
        features: [
          'Instant messaging with groups',
          'Media sharing (images, docs)',
          'User presence indicators',
          'Post and feed system',
          'Profile customization'
        ],
        challenges: 'Ensuring data consistency across distributed Socket.io instances and optimizing the feed algorithm for user engagement.'
      }
    },
    {
      id: 'famille',
      title: 'FamillE',
      description: 'Genealogy app to track ancestors, hereditary/family diseases with tree visualization.',
      icon: <GitGraph className="w-8 h-8 text-[#34495e]" />,
      details: {
        technologies: ['React', 'D3.js', 'SQLite', 'Python (FastAPI)'],
        features: [
          'Interactive family tree visualization',
          'Hereditary disease tracking',
          'Historical document storage',
          'Collaborative tree editing',
          'Privacy-focused data sharing'
        ],
        challenges: 'Developing a performant and intuitive tree visualization using D3.js that can handle deeply nested family structures with hundreds of nodes.'
      }
    }
  ];

  const handleFormSubmit = async (data: FormData) => {
    const isJoin = modalState?.title.startsWith('Join');

    try {
      await submitProjectRequest({
        type: isJoin ? 'join' : 'buy',
        project_id: selectedProject?.id ?? null,
        project_title: modalState?.title.replace(/^(Join|Buy) /, ''),
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        reason: data.reason,
      });

      setModalState(null);
      setToast("Success! Thank you for your interest.");
    } catch (err) {
      setToast("Une erreur est survenue. Réessaie plus tard.");
    } finally {
      setTimeout(() => setToast(null), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 selection:bg-[#2ecc71]/30 ${isDarkMode ? 'bg-[#0f172a] text-slate-200' : 'bg-[#f8f9fa] text-[#34495e]'}`}>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-transparent z-50 pointer-events-none">
        <div 
          className="h-full bg-[#2ecc71] shadow-[0_0_10px_#2ecc71] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Header / Nav */}
      <nav className={`fixed top-0 w-full z-40 backdrop-blur-md border-b transition-colors duration-300 ${isDarkMode ? 'bg-[#0f172a]/80 border-slate-800' : 'bg-white/80 border-gray-100'}`}>
        <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
          <span className={`font-black text-2xl tracking-tighter transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>AR.</span>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest">
            <a href="#home" className="hover:text-[#2ecc71] transition-colors">Home</a>
            <a href="#projects" className="hover:text-[#2ecc71] transition-colors">Projects</a>
            <a href="#skills" className="hover:text-[#2ecc71] transition-colors">Skills</a>
            <a href="#contact" className="hover:text-[#2ecc71] transition-colors">Contact</a>
            
            {/* Dark Mode Toggle Desktop */}
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl transition-all ${isDarkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl transition-all ${isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-gray-100 text-gray-600'}`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'} hover:text-[#2ecc71]`}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-b transition-colors duration-300 ${isDarkMode ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-gray-100'} overflow-hidden`}
            >
              <div className="flex flex-col p-6 gap-4 text-sm font-bold uppercase tracking-widest">
                <a 
                  href="#home" 
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 px-4 rounded-xl transition-all ${isDarkMode ? 'hover:bg-slate-800 hover:text-[#2ecc71]' : 'hover:bg-gray-50 hover:text-[#2ecc71]'}`}
                >
                  Home
                </a>
                <a 
                  href="#projects" 
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 px-4 rounded-xl transition-all ${isDarkMode ? 'hover:bg-slate-800 hover:text-[#2ecc71]' : 'hover:bg-gray-50 hover:text-[#2ecc71]'}`}
                >
                  Projects
                </a>
                <a 
                  href="#skills" 
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 px-4 rounded-xl transition-all ${isDarkMode ? 'hover:bg-slate-800 hover:text-[#2ecc71]' : 'hover:bg-gray-50 hover:text-[#2ecc71]'}`}
                >
                  Skills
                </a>
                <a 
                  href="#contact" 
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 px-4 rounded-xl transition-all ${isDarkMode ? 'hover:bg-slate-800 hover:text-[#2ecc71]' : 'hover:bg-gray-50 hover:text-[#2ecc71]'}`}
                >
                  Contact
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section id="home" className="max-w-[1200px] mx-auto px-6 py-16 md:py-32 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8 text-center md:text-left">
            <div className="flex justify-center md:justify-start">
              {/* Profile photo: AR initials placeholder */}
              <div className={`w-20 h-20 md:w-[100px] md:h-[100px] rounded-full flex items-center justify-center text-white text-2xl md:text-3xl font-black shadow-xl border-4 transition-all ${isDarkMode ? 'bg-gradient-to-br from-slate-700 to-slate-900 border-slate-800' : 'bg-gradient-to-br from-[#34495e] to-[#2c3e50] border-white'}`}>
                AR
              </div>
            </div>
            <div className="space-y-4">
              <h1 className={`text-4xl md:text-6xl font-black leading-tight transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>
                BOUANGA MAKITA <br />
                <span className="text-[#2ecc71]">Aime Rold</span>
              </h1>
              <p className={`text-lg md:text-xl max-w-xl mx-auto md:mx-0 font-medium transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                 I'm an IT student Junior in cybersecurity and software development. Passionate about building productions, systems and securing them. Let's me know about your project and I will be happy to collaborate with you.
              </p> 
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a href="mailto:aimeroldbouanga016@gmail.com" className="px-8 py-4 bg-[#34495e] text-white rounded-2xl font-bold hover:bg-[#2ecc71] hover:shadow-[0_0_15px_#2ecc71] transition-all">
                Hire Me
              </a>
              <a 
                href="/Aimerold_resume.pdf" 
                download="Aimerold_resume.pdf"
                className={`px-8 py-4 rounded-2xl font-bold flex items-center gap-2 border transition-all ${isDarkMode ? 'bg-slate-800 text-white border-slate-700 hover:bg-slate-700 hover:border-[#2ecc71]' : 'bg-white text-[#34495e] border-gray-200 hover:border-[#2ecc71] hover:text-[#2ecc71] shadow-sm'}`}
              >
                <Download size={20} className="text-[#2ecc71]" />
                Download my Resume
              </a>
              <div className="flex gap-2">
                <a 
                  href="https://www.linkedin.com/in/aim%C3%A9-rold-bouanga-315755296/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`p-4 rounded-2xl shadow-sm hover:text-[#2ecc71] transition-all ${isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-white text-[#34495e]'}`}
                >
                  <Linkedin size={20}/>
                </a>
                <a 
                  href="https://github.com/Aimerold/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`p-4 rounded-2xl shadow-sm hover:text-[#2ecc71] transition-all ${isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-white text-[#34495e]'}`}
                >
                  <Github size={20}/>
                </a>
              </div>
            </div>
          </div>
          <div className="flex-1 hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-[#2ecc71] blur-[100px] opacity-10 rounded-full"></div>
              <div className={`relative p-8 rounded-[40px] shadow-2xl border transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-50'}`}>
                <div className="flex gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="space-y-4 font-mono text-sm">
                  <p className="text-blue-500">const developer = {'{'}</p>
                  <p className="pl-4">name: <span className="text-green-600">"Aimerold Bouanga"</span>,</p>
                  <p className="pl-4">role: <span className="text-green-600">"L1 SOC & Backend Developer"</span>,</p>
                  <p className="pl-4">location: <span className="text-green-600">"Republic of Rwanda"</span>,</p>
                  <p className="pl-4">status: <span className="text-green-600">"Available"</span></p>
                  <p className="text-blue-500">{'}'};</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className={`py-24 transition-colors duration-300 ${isDarkMode ? 'bg-[#0f172a]' : 'bg-white'}`}>
          <div className="max-w-[1200px] mx-auto px-6 space-y-16">
            <div className="text-center space-y-4">
              <h2 className={`text-4xl font-black transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>Featured Projects</h2>
              <div className="w-20 h-1.5 bg-[#2ecc71] mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project) => (
                <div key={project.id} className={`group p-8 rounded-[32px] border transition-all duration-500 ${isDarkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50' : 'bg-[#f8f9fa] border-transparent hover:border-gray-100 hover:bg-white hover:shadow-2xl'}`}>
                  <div className="space-y-6">
                    <div className={`p-4 rounded-2xl w-fit shadow-sm group-hover:scale-110 transition-transform ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
                      {React.cloneElement(project.icon as React.ReactElement, { className: `w-8 h-8 ${isDarkMode ? 'text-[#2ecc71]' : 'text-[#34495e]'}` })}
                    </div>
                    <div className="space-y-2">
                      <h3 className={`text-2xl font-black transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>{project.title}</h3>
                      <p className={`leading-relaxed transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-500'}`}>{project.description}</p>
                    </div>
                    <div className="space-y-4 pt-4">
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className={`w-full py-4 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 ${isDarkMode ? 'bg-slate-800 text-[#2ecc71] hover:bg-slate-700' : 'bg-white text-[#34495e] border border-gray-100 hover:border-[#2ecc71] hover:text-[#2ecc71]'}`}
                      >
                        Learn More <ChevronRight size={18} />
                      </button>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <button 
                          onClick={() => setModalState({ isOpen: true, title: `Join ${project.title}` })}
                          className="flex-1 py-4 bg-[#34495e] text-white font-bold rounded-2xl hover:bg-[#2ecc71] hover:shadow-[0_0_15px_#2ecc71] transition-all"
                        >
                          Join Project
                        </button>
                        <button 
                          onClick={() => setModalState({ isOpen: true, title: `Buy ${project.title}` })}
                          className={`flex-1 py-4 font-bold rounded-2xl transition-all ${isDarkMode ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-[#34495e] text-white hover:bg-[#2ecc71] hover:shadow-[0_0_15px_#2ecc71]'}`}
                        >
                          Buy Project
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 max-w-[1200px] mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
            <h2 className={`text-4xl font-black transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>Technical Skills</h2>
            <div className="w-20 h-1.5 bg-[#2ecc71] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Programming */}
            <div className={`p-8 rounded-[32px] shadow-sm border transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-50'} space-y-6`}>
              <h3 className={`text-xl font-black flex items-center gap-2 transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>
                <div className="w-2 h-6 bg-[#2ecc71] rounded-full"></div>
                Programming
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Excel', 'Python', 'C', 'Java', 'JavaScript', 'HTML/CSS', 'Flutter/Dart'].map(s => (
                  <span key={s} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-[#f8f9fa] text-[#34495e]'}`}>{s}</span>
                ))}
              </div>
              <div className={`pt-4 border-t transition-colors ${isDarkMode ? 'border-slate-800' : 'border-gray-50'} space-y-4`}>
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase mb-2">Learning</p>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Next.js'].map(s => (
                      <span key={s} className="px-4 py-2 bg-[#2ecc71]/5 text-[#2ecc71] rounded-xl text-sm font-bold">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase mb-2">Backend</p>
                  <div className="flex flex-wrap gap-2">
                    {['FastAPI', 'Django'].map(s => (
                      <span key={s} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-50 text-slate-500'}`}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Databases */}
            <div className={`p-8 rounded-[32px] shadow-sm border transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-50'} space-y-6`}>
              <h3 className={`text-xl font-black flex items-center gap-2 transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>
                <div className="w-2 h-6 bg-[#2ecc71] rounded-full"></div>
                Databases
              </h3>
              <div className="flex flex-wrap gap-2">
                {['PostgreSQL', 'MySQL', 'Supabase', 'Firebase'].map(s => (
                  <span key={s} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-[#f8f9fa] text-[#34495e]'}`}>{s}</span>
                ))}
              </div>
              <div className={`pt-4 border-t transition-colors ${isDarkMode ? 'border-slate-800' : 'border-gray-50'}`}>
                <p className="text-xs font-black text-gray-400 uppercase mb-3">SQL Mastery</p>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-gray-400">
                  <span>• CREATE DATABASE</span>
                  <span>• CREATE TABLE</span>
                  <span>• CREATE INDEX</span>
                  <span>• SELECT / UPDATE</span>
                  <span>• INSERT / DELETE</span>
                  <span>• ALTER DATABASE</span>
                  <span>• DROP TABLE</span>
                </div>
              </div>
            </div>

            {/* AI & Automation */}
            <div className={`p-8 rounded-[32px] shadow-sm border transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-50'} space-y-6`}>
              <h3 className={`text-xl font-black flex items-center gap-2 transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>
                <div className="w-2 h-6 bg-[#2ecc71] rounded-full"></div>
                AI & Automation
              </h3>
              <div className="flex flex-wrap gap-2">
                {['N8N', 'Claudcode', 'Cursor', 'Codex', 'ChatGPT', 'ManuAI', 'AI Studio', 'ElementAI', 'LovableAI', 'Deepseek', 'OpenClaw'].map(s => (
                  <span key={s} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-[#f8f9fa] text-[#34495e]'}`}>{s}</span>
                ))}
              </div>
              <div className={`pt-4 border-t transition-colors ${isDarkMode ? 'border-slate-800' : 'border-gray-50'}`}>
                <p className="text-xs font-black text-gray-400 uppercase mb-3">Networking</p>
                <div className="flex flex-wrap gap-2 text-[10px] font-bold text-gray-400">
                  <span>IP ADDRESS • LAN • VLAN • CONFIGURATION</span>
                </div>
              </div>
            </div>

            {/* Junior Cybersecurity */}
            <div className={`p-8 rounded-[32px] shadow-sm border transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-50'} space-y-6`}>
              <h3 className={`text-xl font-black flex items-center gap-2 transition-colors ${isDarkMode ? 'text-white' : 'text-[#34495e]'}`}>
                <div className="w-2 h-6 bg-[#2ecc71] rounded-full"></div>
                Junior Cybersecurity
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  'Linux Command Line',
                  'Network Fundamentals',
                  'TCP/IP & OSI Model',
                  'Basic Network Troubleshooting',
                  'Wireshark',
                  'Nmap',
                  'Basic Network Security',
                  'Static & Dynamic Routing (OSPF, RIP)',
                  'Access Control Lists (ACLs)',
                  'Firewall Fundamentals',
                  'Basic Vulnerability Assessment',
                  'Virtual Machines (VirtualBox / VMware)',
                  'Bash Scripting (Basic)',
                  'Continuous Learning in Cybersecurity'
                ].map(s => (
                  <span key={s} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors flex items-center justify-center text-center h-full ${isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-[#f8f9fa] text-[#34495e]'}`}>{s}</span>
                ))}
              </div>
              <div className={`pt-4 border-t transition-colors ${isDarkMode ? 'border-slate-800' : 'border-gray-50'}`}>
                <p className="text-xs font-black text-gray-400 uppercase mb-3">Security & Defense</p>
                <div className="flex flex-wrap gap-2 text-[10px] font-bold text-gray-400">
                  <span>PACKET ANALYSIS • RECONNAISSANCE • DEFENSE IN DEPTH • INCIDENT RESPONSE</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GitHub Statistics Section */}
        <GitHubStats isDarkMode={isDarkMode} />
      </main>

      {/* Footer */}
      <footer id="contact" className={`w-full pt-20 pb-10 transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-white' : 'bg-[#34495e] text-white'}`}>
        <div className="w-full px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="space-y-6">
              <span className="font-black text-3xl tracking-tighter">AR.</span>
              <p className={`text-sm leading-relaxed transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}>
                Junior in cybersecurity and software development dedicated to building high-quality digital solutions and securing them. Let's create something amazing together.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://www.linkedin.com/in/aim%C3%A9-rold-bouanga-315755296/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 bg-white/5 rounded-xl hover:bg-[#2ecc71] transition-all"
                >
                  <Linkedin size={18}/>
                </a>
                <a 
                  href="https://github.com/Aimerold/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 bg-white/5 rounded-xl hover:bg-[#2ecc71] transition-all"
                >
                  <Github size={18}/>
                </a>
                <button onClick={() => console.log('Twitter')} className="p-3 bg-white/5 rounded-xl hover:bg-[#2ecc71] transition-all"><Twitter size={18}/></button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="font-black text-lg">Quick Links</h4>
              <ul className={`space-y-4 text-sm transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}>
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
                <li><a href="#skills" className="hover:text-white transition-colors">Skills</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="font-black text-lg">Contact Info</h4>
              <ul className={`space-y-4 text-sm transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}>
                <li className="flex items-center gap-3"><Phone size={16} className="text-[#2ecc71]"/> +250739353103 & +250792695823</li>
                <li className="flex items-center gap-3 break-all"><Mail size={16} className="text-[#2ecc71]"/> aimeroldbouanga016@gmail.com</li>
                <li className="flex items-center gap-3"><MapPin size={16} className="text-[#2ecc71]"/> Republic of Rwanda ( Kigali city )</li>
              </ul>
            </div>

            {/* Newsletter / CTA */}
            <div className="space-y-6">
              <h4 className="font-black text-lg">Ready to start?</h4>
              <p className={`text-sm transition-colors ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}>Feel free to reach out for any collaboration or project inquiries.</p>
              <a href="mailto:aimeroldbouanga016@gmail.com" className="inline-block px-6 py-3 bg-[#2ecc71] text-white font-bold rounded-xl hover:shadow-[0_0_15px_#2ecc71] transition-all">
                Send Message
              </a>
            </div>
          </div>

          <div className={`pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-6 transition-colors ${isDarkMode ? 'border-slate-800' : 'border-white/5'}`}>
            <p className="text-gray-500 text-xs text-center md:text-left">
              © 2027 Aimerold BOUANGA All rights reserved
            </p>
            <button 
              onClick={scrollToTop}
              className={`p-4 bg-[#2ecc71] text-white rounded-2xl shadow-xl transition-all duration-500 ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Toasts */}
      <AnimatePresence>
        {modalState?.isOpen && (
          <Modal 
            isOpen={modalState.isOpen}
            title={modalState.title}
            onClose={() => setModalState(null)}
            onSubmit={handleFormSubmit}
            isDarkMode={isDarkMode}
          />
        )}
        {toast && (
          <Toast message={toast} onClose={() => setToast(null)} />
        )}
        {selectedProject && (
          <ProjectDetailModal 
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            isDarkMode={isDarkMode}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
