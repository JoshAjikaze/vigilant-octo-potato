import React, { useState, useEffect } from 'react';
import { Home, User, FileText, Briefcase, MessageSquare, Mail, Menu, X, Code, Database, Server, Layers } from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const navigation = [
    { id: 'home', label: 'HOME', icon: Home },
    { id: 'about', label: 'ABOUT ME', icon: User },
    { id: 'resume', label: 'RESUME', icon: FileText },
    { id: 'portfolio', label: 'PROJECTS', icon: Briefcase },
    { id: 'testimonials', label: 'TESTIMONIALS', icon: MessageSquare },
    { id: 'contact', label: 'CONTACT', icon: Mail },
  ];

  const stats = [
    { number: '5+', label: 'YEARS EXPERIENCE' },
    { number: '12+', label: 'PROJECTS COMPLETED' },
    { number: '8+', label: 'HAPPY CLIENTS' },
    { number: '4', label: 'TECH STACKS' },
  ];

  const services = [
    { title: 'BACKEND DEVELOPMENT', desc: 'Building robust APIs with Django, FastAPI, and Express', icon: '⚙️' },
    { title: 'FRONTEND DEVELOPMENT', desc: 'Creating dynamic UIs with React and modern JavaScript', icon: '💻' },
    { title: 'FULL STACK SOLUTIONS', desc: 'End-to-end application development and deployment', icon: '🚀' },
  ];

  const skills = [
    { name: 'Python', level: 95, color: 'bg-blue-500' },
    { name: 'JavaScript/TypeScript', level: 90, color: 'bg-yellow-500' },
    { name: 'React', level: 88, color: 'bg-cyan-500' },
    { name: 'Django & FastAPI', level: 92, color: 'bg-green-500' },
    { name: 'Express.js', level: 85, color: 'bg-gray-700' },
    { name: 'Golang', level: 75, color: 'bg-blue-400' },
  ];

  const techStack = {
    backend: ['Django', 'FastAPI', 'Express.js', 'Node.js'],
    frontend: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    languages: ['Python', 'JavaScript', 'TypeScript', 'Golang'],
    tools: ['Git', 'Docker', 'PostgreSQL', 'MongoDB', 'Redis']
  };

  const portfolioItems = [
    { 
      id: 1, 
      title: 'E-Commerce Platform',
      tech: 'Django + React',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=300&fit=crop',
      category: 'fullstack'
    },
    { 
      id: 2, 
      title: 'Real-time Chat API',
      tech: 'FastAPI + WebSockets',
      image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=400&h=300&fit=crop',
      category: 'backend'
    },
    { 
      id: 3, 
      title: 'Analytics Dashboard',
      tech: 'React + TypeScript',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      category: 'frontend'
    },
    { 
      id: 4, 
      title: 'Microservices Architecture',
      tech: 'Golang + Docker',
      image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=300&fit=crop',
      category: 'backend'
    },
  ];

  const testimonials = [
    { name: 'Sarah Chen', role: 'CTO, TechStart', text: 'Exceptional developer with deep knowledge of both frontend and backend. Delivered our MVP ahead of schedule.' },
    { name: 'Michael Rodriguez', role: 'Product Manager', text: 'Outstanding problem-solving skills. Built a scalable API that handles millions of requests daily.' },
    { name: 'Emily Watson', role: 'Startup Founder', text: 'Transformed our idea into a production-ready application. Great communication throughout the project.' },
    { name: 'David Kim', role: 'Engineering Lead', text: 'Top-notch code quality and best practices. A pleasure to work with on complex full-stack projects.' },
  ];

  const handleNavClick = (id) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
  };

  const renderSection = () => {
    switch(activeSection) {
      case 'home':
        return (
          <div className={`flex-1 flex items-center justify-center transition-all duration-1000 px-4 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-left space-y-4 sm:space-y-6 max-w-2xl w-full">
              <h2 className="text-xl sm:text-2xl font-light text-gray-600 animate-fade-in">HI THERE!</h2>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold animate-slide-in">
                I'M  <span className="text-purple-600">JOSHUA</span>
              </h1>
              
              <p className="text-base sm:text-xl text-gray-600 font-light animate-fade-in-delay">
                Django | FastAPI | Express | React
              </p>
              <p className="text-sm sm:text-base text-gray-500 leading-relaxed animate-fade-in-delay-2">
                Passionate full-stack developer with 5 years of experience building scalable web applications. 
                Specialized in Python, JavaScript/TypeScript, and modern frameworks. Delivered 12+ successful projects 
                from concept to deployment.
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-3 animate-fade-in-delay-2">
                <span className="px-3 sm:px-4 py-1 sm:py-2 bg-blue-100 text-blue-700 rounded-full text-xs sm:text-sm font-medium">Python</span>
                <span className="px-3 sm:px-4 py-1 sm:py-2 bg-yellow-100 text-yellow-700 rounded-full text-xs sm:text-sm font-medium">JavaScript</span>
                <span className="px-3 sm:px-4 py-1 sm:py-2 bg-blue-100 text-blue-700 rounded-full text-xs sm:text-sm font-medium">TypeScript</span>
                <span className="px-3 sm:px-4 py-1 sm:py-2 bg-cyan-100 text-cyan-700 rounded-full text-xs sm:text-sm font-medium">Golang</span>
              </div>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-bounce-in text-sm sm:text-base">
                VIEW MY WORK
              </button>
            </div>
          </div>
        );
      
      case 'about':
        return (
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 animate-fade-in">
            <div className="max-w-5xl mx-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12">ABOUT ME</h1>
              <div className="space-y-6 sm:space-y-8">
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  I'm <span className="font-bold">Joshua Ajiwojuolorun</span>, a <span className="font-bold text-purple-600">Full Stack Developer</span> specializing in modern web technologies
                </p>
                <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
                  With 5 years of hands-on experience, I build robust, scalable applications using cutting-edge technologies. 
                  My expertise spans backend frameworks like Django, FastAPI, and Express, combined with frontend mastery in React. 
                  I'm proficient in Python, JavaScript, TypeScript, and Golang, allowing me to choose the right tool for each challenge.
                </p>
                
                <h3 className="text-xl sm:text-2xl font-bold mt-8 sm:mt-12 mb-4 sm:mb-6">Professional Stats</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8 sm:mb-12">
                  {stats.map((stat, idx) => (
                    <div key={idx} className="bg-linear-to-br from-purple-600 to-purple-800 text-white p-4 sm:p-6 text-center transform transition-all duration-300 hover:scale-105 hover:shadow-xl rounded-lg">
                      <div className="text-2xl sm:text-4xl font-bold mb-2">{stat.number}</div>
                      <div className="text-xs sm:text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">What I Do</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
                  {services.map((service, idx) => (
                    <div key={idx} className="border-2 border-purple-200 p-4 sm:p-6 hover:border-purple-600 transition-all duration-300 transform hover:-translate-y-2 rounded-lg hover:shadow-xl">
                      <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{service.icon}</div>
                      <h4 className="font-bold mb-2 text-sm sm:text-base text-purple-600">{service.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-500">{service.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Technical Skills</h3>
                <div className="space-y-4">
                  {skills.map((skill, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-sm sm:text-base">{skill.name}</span>
                        <span className="text-sm text-gray-600">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 overflow-hidden">
                        <div 
                          className={`${skill.color} h-full rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mt-8 mb-4 sm:mb-6">Tech Stack</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
                    <h4 className="font-bold mb-3 text-purple-600 flex items-center gap-2">
                      <Server size={20} /> Backend
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {techStack.backend.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white border border-gray-300 rounded text-xs sm:text-sm">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
                    <h4 className="font-bold mb-3 text-purple-600 flex items-center gap-2">
                      <Code size={20} /> Frontend
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {techStack.frontend.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white border border-gray-300 rounded text-xs sm:text-sm">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
                    <h4 className="font-bold mb-3 text-purple-600 flex items-center gap-2">
                      <Layers size={20} /> Languages
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {techStack.languages.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white border border-gray-300 rounded text-xs sm:text-sm">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
                    <h4 className="font-bold mb-3 text-purple-600 flex items-center gap-2">
                      <Database size={20} /> Tools & Database
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {techStack.tools.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white border border-gray-300 rounded text-xs sm:text-sm">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'resume':
        return (
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 animate-fade-in">
            <div className="max-w-5xl mx-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12">RESUME</h1>
              
              <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-purple-600">EDUCATION</h3>
                  <div className="space-y-4 sm:space-y-6">
                    <div className="border-l-4 border-purple-600 pl-4 sm:pl-6 pb-4 sm:pb-6 transform transition-all duration-300 hover:translate-x-2">
                      <div className="text-xs sm:text-sm text-gray-500 mb-2">2015-2019</div>
                      <h4 className="font-bold text-base sm:text-lg">Bachelor of Computer Science</h4>
                      <p className="text-sm sm:text-base text-gray-600">University of Technology</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-2">Focus: Software Engineering & Web Development</p>
                    </div>
                    <div className="border-l-4 border-purple-600 pl-4 sm:pl-6 pb-4 sm:pb-6 transform transition-all duration-300 hover:translate-x-2">
                      <div className="text-xs sm:text-sm text-gray-500 mb-2">2020-2021</div>
                      <h4 className="font-bold text-base sm:text-lg">Full Stack Certification</h4>
                      <p className="text-sm sm:text-base text-gray-600">Online Bootcamp</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-2">Advanced JavaScript, React & Node.js</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-purple-600">EXPERIENCE</h3>
                  <div className="space-y-4 sm:space-y-6">
                    <div className="border-l-4 border-purple-600 pl-4 sm:pl-6 pb-4 sm:pb-6 transform transition-all duration-300 hover:translate-x-2">
                      <div className="text-xs sm:text-sm text-gray-500 mb-2">2022-Present</div>
                      <h4 className="font-bold text-base sm:text-lg">Senior Full Stack Developer</h4>
                      <p className="text-sm sm:text-base text-gray-600">Tech Solutions Inc.</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-2">Leading development of enterprise applications using Django, React, and AWS</p>
                    </div>
                    <div className="border-l-4 border-purple-600 pl-4 sm:pl-6 pb-4 sm:pb-6 transform transition-all duration-300 hover:translate-x-2">
                      <div className="text-xs sm:text-sm text-gray-500 mb-2">2020-2022</div>
                      <h4 className="font-bold text-base sm:text-lg">Full Stack Developer</h4>
                      <p className="text-sm sm:text-base text-gray-600">StartUp Ventures</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-2">Built RESTful APIs with FastAPI and modern frontends with React</p>
                    </div>
                    <div className="border-l-4 border-purple-600 pl-4 sm:pl-6 pb-4 sm:pb-6 transform transition-all duration-300 hover:translate-x-2">
                      <div className="text-xs sm:text-sm text-gray-500 mb-2">2019-2020</div>
                      <h4 className="font-bold text-base sm:text-lg">Junior Developer</h4>
                      <p className="text-sm sm:text-base text-gray-600">Digital Agency</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-2">Developed web applications using Express.js and JavaScript</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'portfolio':
        return (
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 animate-fade-in">
            <div className="max-w-6xl mx-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8">PROJECTS</h1>
              
              <div className="flex flex-wrap gap-2 sm:gap-4 mb-6 sm:mb-8">
                <button className="px-4 sm:px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors text-xs sm:text-sm">ALL</button>
                <button className="px-4 sm:px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors text-xs sm:text-sm">FULL STACK</button>
                <button className="px-4 sm:px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors text-xs sm:text-sm">BACKEND</button>
                <button className="px-4 sm:px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors text-xs sm:text-sm">FRONTEND</button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {portfolioItems.map((item, idx) => (
                  <div key={item.id} className="relative overflow-hidden group cursor-pointer transform transition-all duration-500 hover:scale-105 rounded-lg shadow-lg"
                       style={{animationDelay: `${idx * 100}ms`}}>
                    <img src={item.image} alt={item.title} className="w-full h-48 sm:h-64 object-cover" />
                    <div className="absolute inset-0 bg-linear-to-t from-purple-900 via-purple-600 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-white">
                      <h3 className="text-lg sm:text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-xs sm:text-sm mb-4">{item.tech}</p>
                      <button className="px-4 py-2 bg-white text-purple-600 rounded-full font-medium text-xs sm:text-sm hover:bg-gray-100 transition-colors">
                        VIEW DETAILS
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'testimonials':
        return (
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 animate-fade-in">
            <div className="max-w-5xl mx-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12">TESTIMONIALS</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {testimonials.map((testimonial, idx) => (
                  <div key={idx} className="bg-linear-to-br from-purple-600 to-purple-800 text-white p-6 sm:p-8 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                       style={{animationDelay: `${idx * 100}ms`}}>
                    <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white bg-opacity-20 rounded-full shrink-0 flex items-center justify-center text-lg sm:text-xl font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base">{testimonial.name}</h4>
                        <p className="text-xs sm:text-sm text-purple-200">{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">{testimonial.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12 animate-fade-in overflow-y-auto">
            <div className="max-w-2xl w-full">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8">CONTACT</h1>
              <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">Let's build something amazing together!</p>
              
              <div className="space-y-4 sm:space-y-6">
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <input type="text" placeholder="Your Name" className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 focus:border-purple-600 focus:outline-none transition-colors rounded-lg text-sm sm:text-base" />
                  <input type="email" placeholder="Your Email" className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 focus:border-purple-600 focus:outline-none transition-colors rounded-lg text-sm sm:text-base" />
                </div>
                <input type="text" placeholder="Subject" className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 focus:border-purple-600 focus:outline-none transition-colors rounded-lg text-sm sm:text-base" />
                <textarea placeholder="Your Message" rows={6} className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 focus:border-purple-600 focus:outline-none transition-colors resize-none rounded-lg text-sm sm:text-base"></textarea>
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 text-sm sm:text-base shadow-lg">
                  SEND MESSAGE
                </button>
              </div>
              
              <div className="mt-8 sm:mt-12 p-6 bg-linear-to-r from-purple-50 to-blue-50 rounded-lg">
                <h3 className="text-lg sm:text-xl font-bold mb-4 text-purple-600">Connect With Me</h3>
                <div className="flex flex-wrap gap-4">
                  <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors text-sm sm:text-base">
                    <span>📧</span> email@example.com
                  </a>
                  <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors text-sm sm:text-base">
                    <span>💼</span> LinkedIn
                  </a>
                  <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors text-sm sm:text-base">
                    <span>🐙</span> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-linear-to-r from-purple-600 to-purple-800 p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-full overflow-hidden border-2 border-white flex items-center justify-center font-bold text-purple-600 text-lg">
            FS
          </div>
          <span className="font-bold text-lg text-white">FULL STACK DEV</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-white">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="bg-linear-to-b from-purple-600 to-purple-800 w-64 h-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="mb-8 flex justify-center">
                <div className="w-24 h-24 bg-white rounded-full overflow-hidden border-4 border-white shadow-xl flex items-center justify-center font-bold text-purple-600 text-3xl">
                  FS
                </div>
              </div>
              <nav className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center gap-3 font-medium ${
                        activeSection === item.id
                          ? 'bg-white text-purple-600 shadow-lg'
                          : 'hover:bg-purple-700 hover:text-white text-white'
                      }`}
                    >
                      <Icon size={18} />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-80 bg-[#4500b2] text-white flex-col items-center py-12 relative shadow-2xl">
        <div className="mb-8 transform transition-transform duration-300 hover:scale-105">
          <div className="w-32 h-32 bg-[#00FFBC] rounded-full overflow-hidden border-4 border-white shadow-xl flex items-center justify-center font-bold text-purple-600 text-4xl">
            FS
          </div>
        </div>

        <nav className="space-y-2 w-full px-8">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full text-left px-6 py-4 rounded-lg transition-all duration-300 flex items-center gap-3 font-medium ${
                  activeSection === item.id
                    ? 'bg-[#00FFBC] text-purple-600 shadow-lg transform scale-105'
                    : 'hover:bg-purple-700 hover:text-white hover:translate-x-2'
                }`}
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {renderSection()}
      </div>

      {/* Social Icons - Hidden on mobile */}
      <div className="hidden lg:block fixed right-8 top-1/2 transform -translate-y-1/2 space-y-4">
        {['💻', '🐙', '💼', '📧'].map((icon, idx) => (
          <div key={idx} className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg">
            {icon}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-in {
          from { 
            opacity: 0;
            transform: translateX(-50px);
          }
          to { 
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes bounce-in {
          0% { 
            opacity: 0;
            transform: scale(0.8);
          }
          50% { 
            transform: scale(1.05);
          }
          100% { 
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in 0.6s ease-out 0.2s backwards;
        }

        .animate-fade-in-delay-2 {
          animation: fade-in 0.6s ease-out 0.4s backwards;
        }

        .animate-slide-in {
          animation: slide-in 0.8s ease-out;
        }

        .animate-bounce-in {
          animation: bounce-in 0.8s ease-out 0.6s backwards;
        }
      `}</style>
    </div>
  );
};

export default App;