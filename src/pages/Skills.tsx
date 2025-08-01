import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Server, 
  GitBranch,
  Palette,
  Zap,
  CheckCircle,
  Star
} from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const skillCategories = {
    frontend: {
      title: 'Frontend Development',
      icon: Smartphone,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React.js', level: 90, icon: '⚛️' },
        { name: 'TypeScript', level: 85, icon: '📘' },
        { name: 'JavaScript', level: 95, icon: '🟨' },
        { name: 'HTML5', level: 98, icon: '🧡' },
        { name: 'CSS3', level: 92, icon: '💙' },
        { name: 'Tailwind CSS', level: 88, icon: '🎨' },
        { name: 'Framer Motion', level: 80, icon: '🎭' },
        { name: 'Responsive Design', level: 95, icon: '📱' }
      ]
    },
    backend: {
      title: 'Backend Development',
      icon: Server,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Node.js', level: 85, icon: '🟢' },
        { name: 'Express.js', level: 88, icon: '🚀' },
        { name: 'REST APIs', level: 90, icon: '🔗' },
        { name: 'GraphQL', level: 75, icon: '📊' },
        { name: 'Authentication', level: 85, icon: '🔐' },
        { name: 'Middleware', level: 82, icon: '⚙️' },
        { name: 'API Testing', level: 80, icon: '🧪' },
        { name: 'Server Deployment', level: 78, icon: '☁️' }
      ]
    },
    database: {
      title: 'Database & Storage',
      icon: Database,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'MongoDB', level: 85, icon: '🍃' },
        { name: 'PostgreSQL', level: 80, icon: '🐘' },
        { name: 'MySQL', level: 82, icon: '🐬' },
        { name: 'Redis', level: 75, icon: '🔴' },
        { name: 'Database Design', level: 88, icon: '🏗️' },
        { name: 'Query Optimization', level: 78, icon: '⚡' },
        { name: 'Data Modeling', level: 85, icon: '📐' },
        { name: 'Cloud Storage', level: 80, icon: '☁️' }
      ]
    },
    tools: {
      title: 'Tools & Technologies',
      icon: Zap,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Git & GitHub', level: 92, icon: '🐙' },
        { name: 'VS Code', level: 95, icon: '💙' },
        { name: 'Docker', level: 75, icon: '🐳' },
        { name: 'AWS', level: 70, icon: '☁️' },
        { name: 'Postman', level: 90, icon: '📮' },
        { name: 'Figma', level: 85, icon: '🎨' },
        { name: 'Linux', level: 80, icon: '🐧' },
        { name: 'Webpack', level: 78, icon: '📦' }
      ]
    }
  };

  const achievements = [
    {
      title: 'Full Stack Certification',
      description: 'Completed comprehensive full-stack development course at Learn2Earns Labs',
      icon: '🎓',
      date: '2024'
    },
    {
      title: '15+ Projects Completed',
      description: 'Successfully delivered multiple web applications with modern technologies',
      icon: '🚀',
      date: '2024'
    },
    {
      title: 'Modern Web Technologies',
      description: 'Proficient in latest React, Node.js, and database technologies',
      icon: '⚡',
      date: '2024'
    },
    {
      title: 'Responsive Design Expert',
      description: 'Specialized in creating mobile-first, responsive web applications',
      icon: '📱',
      date: '2024'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-16 px-4"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Skills</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {Object.entries(skillCategories).map(([key, category]) => {
            const Icon = category.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === key
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span>{category.title}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {skillCategories[activeCategory].skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <h3 className="text-white font-semibold">{skill.name}</h3>
                </div>
                <span className="text-purple-400 font-bold">{skill.level}%</span>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                  className={`h-2 rounded-full bg-gradient-to-r ${skillCategories[activeCategory].color}`}
                />
              </div>
              
              <div className="flex justify-between text-xs text-gray-400">
                <span>Beginner</span>
                <span>Expert</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Achievements & Milestones</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 text-center"
              >
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h3 className="text-white font-semibold mb-2">{achievement.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{achievement.description}</p>
                <span className="text-purple-400 font-semibold">{achievement.date}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Learning Journey */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
        >
          <h2 className="text-3xl font-bold text-white mb-6 text-center">My Learning Journey</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Frontend Mastery</h3>
              <p className="text-gray-400">Started with HTML, CSS, and JavaScript. Now proficient in React, TypeScript, and modern frontend frameworks.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Server className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Backend Development</h3>
              <p className="text-gray-400">Expanded into server-side development with Node.js, Express, and database management for full-stack capabilities.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Continuous Growth</h3>
              <p className="text-gray-400">Always learning new technologies and best practices. Currently exploring cloud services and advanced deployment strategies.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Skills;