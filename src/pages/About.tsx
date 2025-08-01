import React from 'react';
import { motion } from 'framer-motion';
import { Code, Lightbulb, Target, Heart, Calendar, MapPin, GraduationCap, Briefcase } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Projects Completed', value: '15+', icon: Briefcase },
    { label: 'Technologies Learned', value: '12+', icon: Code },
    { label: 'Months of Learning', value: '8+', icon: Calendar },
    { label: 'Coffee Cups', value: '∞', icon: Heart },
  ];

  const timeline = [
    {
      year: '2024',
      title: 'Full Stack Development',
      company: 'Learn2Earns Labs',
      description: 'Currently learning modern web development technologies including React, Node.js, and database management.',
      icon: GraduationCap,
    },
    {
      year: '2023',
      title: 'Web Development Journey',
      company: 'Self-Learning',
      description: 'Started my journey into web development, learning HTML, CSS, and JavaScript fundamentals.',
      icon: Code,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-16 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Passionate full-stack developer on a journey to create amazing web experiences
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-lg rounded-xl p-6 text-center border border-white/10"
              >
                <Icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Bio */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-white mb-6">My Story</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Hello! I'm Jitendra Chaudhary, a passionate full-stack web developer currently 
                honing my skills at Learn2Earns Labs. My journey into the world of web development 
                began with curiosity and has evolved into a deep passion for creating digital experiences.
              </p>
              <p>
                I specialize in modern web technologies including React, Node.js, TypeScript, and 
                various databases. My goal is to build applications that not only look great but 
                also provide exceptional user experiences and solve real-world problems.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or sharing my knowledge with fellow developers. I believe 
                in continuous learning and staying updated with the latest industry trends.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin size={18} />
                <span>India</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <GraduationCap size={18} />
                <span>Learn2Earns Labs</span>
              </div>
            </div>
          </motion.div>

          {/* Skills & Interests */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Code className="mr-2" />
                What I Do
              </h3>
              <div className="space-y-3">
                {[
                  'Frontend Development with React & TypeScript',
                  'Backend Development with Node.js',
                  'Database Design & Management',
                  'RESTful API Development',
                  'Responsive Web Design',
                  'Version Control with Git',
                ].map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-purple-400 rounded-full" />
                    <span className="text-gray-300">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Heart className="mr-2" />
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Web Development', 'UI/UX Design', 'Open Source', 'Learning', 'Problem Solving'].map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">My Journey</h2>
          <div className="space-y-8">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.year}
                  initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <span className="text-purple-400 font-semibold">{item.year}</span>
                    </div>
                    <p className="text-purple-300 mb-2">{item.company}</p>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;