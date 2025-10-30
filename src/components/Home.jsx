import React, { useState, useEffect } from 'react';
import { Search, Briefcase, Code, Palette, TrendingUp, Heart, Camera, Zap, MapPin, Clock, DollarSign, Star, Filter, ChevronDown, Users, Building2, Award, X, Send, Bookmark, Share2, ArrowRight, Sparkles, TrendingDown, Globe, CheckCircle2, Bell, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from './useAuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import Tg from '../assets/tg.png';
const JobStarter = () => {
  const { user, logout: authLogout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [selectedLocation, setSelectedLocation] = useState('Все города');
  const [selectedType, setSelectedType] = useState('Все типы');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);  

  const handleLogout = () => {
    authLogout();
    navigate("/login");
  };
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
const categories = [
  { 
    name: 'Frontend', 
    icon: Code, 
    color: 'from-[#2f2f2f] via-[#3a3a3a] to-[#4a4a4a]', 
    jobs: 45, 
    gradient: 'bg-gradient-to-br from-[#2f2f2f] to-[#4a4a4a]' 
  },
  { 
    name: 'Design', 
    icon: Palette, 
    color: 'from-[#333333] via-[#3f3f3f] to-[#555555]', 
    jobs: 32, 
    gradient: 'bg-gradient-to-br from-[#343434] to-[#515151]' 
  },
  { 
    name: 'Marketing', 
    icon: TrendingUp, 
    color: 'from-[#2e2e2e] via-[#3a3a3a] to-[#525252]', 
    jobs: 28, 
    gradient: 'bg-gradient-to-br from-[#2e2e2e] to-[#4e4e4e]' 
  },
  { 
    name: 'Backend', 
    icon: Briefcase, 
    color: 'from-[#2d2d2d] via-[#393939] to-[#505050]', 
    jobs: 38, 
    gradient: 'bg-gradient-to-br from-[#2d2d2d] to-[#4f4f4f]' 
  },
  { 
    name: 'HR', 
    icon: Heart, 
    color: 'from-[#303030] via-[#3b3b3b] to-[#4f4f4f]', 
    jobs: 15, 
    gradient: 'bg-gradient-to-br from-[#303030] to-[#4f4f4f]' 
  },
  { 
    name: 'SMM', 
    icon: Camera, 
    color: 'from-[#2e2e2e] via-[#3a3a3a] to-[#515151]', 
    jobs: 22, 
    gradient: 'bg-gradient-to-br from-[#2e2e2e] to-[#505050]' 
  },
];


  const internships = [
    {
      id: 1,
      title: 'Frontend Developer стажер',
      company: 'TechCorp',
      location: 'Ташкент',
      type: 'Полный день',
      salary: '1,500,000 - 2,500,000 сум',
      category: 'Frontend',
      description: 'Разработка современных веб-приложений на React. Работа с командой опытных разработчиков, участие в создании интерфейсов для крупных проектов.',
      requirements: ['React', 'JavaScript', 'CSS', 'Git', 'TypeScript'],
      responsibilities: ['Разработка UI компонентов', 'Оптимизация производительности', 'Code Review', 'Работа в команде'],
      benefits: ['Гибкий график', 'Обучение', 'Современный офис', 'Корпоративные мероприятия'],
      logo: '🚀',
      rating: 4.8,
      applicants: 24,
      featured: true,
      urgent: false,
      remote: false
    },
    {
      id: 2,
      title: 'UI/UX Designer стажировка',
      company: 'DesignStudio',
      location: 'Самарканд',
      type: 'Гибрид',
      salary: '1,200,000 - 2,000,000 сум',
      category: 'Design',
      description: 'Создание интерфейсов для мобильных приложений и веб-сервисов. Работа с современными инструментами дизайна.',
      requirements: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
      responsibilities: ['Создание макетов', 'Проектирование UX', 'Анализ пользователей', 'A/B тестирование'],
      benefits: ['Удаленная работа', 'Креативная свобода', 'Портфолио проектов', 'Менторство'],
      logo: '🎨',
      rating: 4.9,
      applicants: 18,
      featured: true,
      urgent: false,
      remote: true
    },
    {
      id: 3,
      title: 'Digital Marketing стажер',
      company: 'MarketPro',
      location: 'Ташкент',
      type: 'Удаленно',
      salary: '1,000,000 - 1,800,000 сум',
      category: 'Marketing',
      description: 'Управление рекламными кампаниями в социальных сетях. Анализ метрик и оптимизация рекламы.',
      requirements: ['SMM', 'Analytics', 'Контент', 'Targeting'],
      responsibilities: ['Запуск рекламы', 'Аналитика кампаний', 'Создание контента', 'Работа с блогерами'],
      benefits: ['100% удаленно', 'Гибкий график', 'Бонусы', 'Карьерный рост'],
      logo: '📊',
      rating: 4.6,
      applicants: 31,
      featured: false,
      urgent: true,
      remote: true
    },
    {
      id: 4,
      title: 'Backend разработчик стажер',
      company: 'DataSystems',
      location: 'Бухара',
      type: 'Полный день',
      salary: '1,800,000 - 2,800,000 сум',
      category: 'Backend',
      description: 'Разработка серверной части веб-приложений. Работа с базами данных и API.',
      requirements: ['Node.js', 'Python', 'SQL', 'REST API', 'Docker'],
      responsibilities: ['Разработка API', 'Оптимизация БД', 'Написание тестов', 'Документирование'],
      benefits: ['Офис в центре', 'Современный стек', 'Обучение', 'Страховка'],
      logo: '⚙️',
      rating: 4.7,
      applicants: 15,
      featured: true,
      urgent: false,
      remote: false
    },
    {
      id: 5,
      title: 'HR стажер',
      company: 'PeopleFirst',
      location: 'Ташкент',
      type: 'Гибрид',
      salary: '1,000,000 - 1,500,000 сум',
      category: 'HR',
      description: 'Помощь в подборе персонала и адаптации новых сотрудников.',
      requirements: ['Коммуникация', 'Excel', 'HR-аналитика', 'Английский'],
      responsibilities: ['Подбор кандидатов', 'Проведение интервью', 'Адаптация', 'HR-метрики'],
      benefits: ['Дружная команда', 'Развитие навыков', 'Тренинги', 'Корпоративы'],
      logo: '👥',
      rating: 4.5,
      applicants: 22,
      featured: false,
      urgent: false,
      remote: false
    },
    {
      id: 6,
      title: 'SMM-специалист стажер',
      company: 'SocialBoost',
      location: 'Ташкент',
      type: 'Удаленно',
      salary: '900,000 - 1,600,000 сум',
      category: 'SMM',
      description: 'Ведение социальных сетей и создание контента для брендов.',
      requirements: ['Instagram', 'Telegram', 'Canva', 'Копирайтинг'],
      responsibilities: ['Создание контента', 'Планирование постов', 'Анализ охватов', 'Работа с подписчиками'],
      benefits: ['Удаленная работа', 'Креатив', 'Бонусы за результаты', 'Свободный график'],
      logo: '📱',
      rating: 4.4,
      applicants: 28,
      featured: false,
      urgent: true,
      remote: true
    },
  ];

  const filteredInternships = internships.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Все' || job.category === selectedCategory;
    const matchesLocation = selectedLocation === 'Все города' || job.location === selectedLocation;
    const matchesType = selectedType === 'Все типы' || job.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesLocation && matchesType;
  });

  const handleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
    } else {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  const handleApplyJob = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
      setShowSuccessMessage(true);
      setTimeout(() => {
        setShowSuccessMessage(false);
        setSelectedJob(null);
      }, 2000);
    }
  };

  const handleSearch = () => {
    // Search is automatically filtered
    console.log('Searching for:', searchQuery);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Все');
    setSelectedLocation('Все города');
    setSelectedType('Все типы');
  };

  return (
    // <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
    //   {/* Animated Background */}
    //   <div className="fixed inset-0 overflow-hidden pointer-events-none">
    //     <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
    //     <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
    //     <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
    //   </div>
    <div className="min-h-screen bg-gradient-to-br from- to-black-800 via-gray-700 to-slate-400  text-gray-100 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-[#2a2a2a] to-[#3b3b3b] rounded-full mix-blend-overlay filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-[#343434] to-[#979494] rounded-full mix-blend-overlay filter blur-3xl opacity-25 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-gradient-to-br from-[#d1d1d1] to-[#2c2c2c] rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed top-24 right-4 z-50 bg-green-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-3 animate-slideIn">
          <CheckCircle2 className="w-6 h-6" />
          <div>
            <p className="font-semibold">Заявка отправлена!</p>
            <p className="text-sm opacity-90">Компания свяжется с вами</p>
          </div>
        </div>
      )}
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#1a1a1a]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Логотип */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                {/* Мягкое свечение вместо яркой подсветки */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 rounded-2xl blur-md opacity-40"></div>
                <div className="relative bg-gradient-to-r from-[#2f2f2f] to-[#3a3a3a] p-2.5 rounded-2xl border border-[#3f3f3f]">
                  <Zap className="w-6 h-6 text-gray-200" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-500 via-gray-400 to-gray-500 bg-clip-text text-transparent">
                  Job Starter
                </h1>
                <p className="text-xs text-gray-500 tracking-wide">
                  Путь к успеху
                </p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              {/* Menyu havolalari */}
              <a
                href="#internships"
                className="text-gray-300 hover:text-white font-medium transition flex items-center space-x-1"
              >
                <Briefcase className="w-4 h-4" />
                <span>
                  <Link to="/jobs">Стажировки</Link>
                </span>
              </a>
              <a
                href="#companies"
                className="text-gray-300 hover:text-white font-medium transition flex items-center space-x-1"
              >
                <Building2 className="w-4 h-4" />
                <span>
                  <Link to="/jobs">Компании</Link>
                </span>
              </a>
              <a
                href="#notifications"
                className="text-gray-300 hover:text-white font-medium transition flex items-center space-x-1"
              >
                <Bell className="w-4 h-4" />
                <span>Уведомления</span>
              </a>

              {/* LOGIN HOLATIGA QARAB */}
              {user ? (
                <div className="flex items-center space-x-3">
                  {/* Profil rasmi */}
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="Profil"
                      className="w-9 h-9 rounded-full border-2 border-purple-500 object-cover"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                      {user.displayName?.[0]?.toUpperCase() ||
                        user.email?.[0]?.toUpperCase() ||
                        "U"}
                    </div>
                  )}

                  {/* Ism (faqat katta ekran) */}
                  <span className="text-white font-medium hidden lg:block">
                    {user.displayName || user.email?.split("@")[0]}
                  </span>

                  {/* Chiqish tugmasi */}
                  <button
                    onClick={handleLogout}
                    className="text-gray-400 hover:text-white text-sm font-medium underline-offset-2 hover:underline transition"
                  >
                    Выйти
                  </button>
                </div>
              ) : (
                /* Войти tugmasi */
                <button className="relative px-6 py-2.5 bg-gradient-to-r from-[#2e2e2e] to-[#3b3b3b] text-gray-100 rounded-xl font-medium border border-[#4a4a4a] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:-translate-y-0.5 transition-all">
                  <span className="relative z-10">
                    <Link to="/login">Войти</Link>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#3f3f3f] to-[#4a4a4a] rounded-xl opacity-0 hover:opacity-100 transition-opacity"></div>
                </button>
              )}
            </nav>

            {/* Мобильное меню */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-200"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-xl z-50 md:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <a href="#" className="text-2xl text-white font-semibold">
              Стажировки
            </a>
            <a href="#" className="text-2xl text-white font-semibold">
              Компании
            </a>
            <a href="#" className="text-2xl text-white font-semibold">
              Уведомления
            </a>
            <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold">
              Войти
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-black-500/20 to-gray-600/20 backdrop-blur-sm border border-gray-500/30 rounded-full mb-6 animate-fadeIn">
              <Sparkles className="w-4 h-4 text-black mr-2 animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-r from-black to-gray-500 bg-clip-text text-transparent">
                Более 200+ стажировок доступно
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fadeIn">
              Начни карьеру
              <span className="block bg-gradient-to-r from-red-400 via-gray-400 to-pink-400 bg-clip-text text-transparent mt-2">
                мечты сегодня
              </span>
            </h2>

            <p className="text-xl text-gray-800 max-w-3xl mx-auto mb-12 animate-fadeIn">
              Найди идеальную стажировку среди лучших компаний Узбекистана. Твой
              путь к успеху начинается прямо сейчас!
            </p>

            {/* Floating Search Bar */}
            <div className="max-w-5xl mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-xl opacity-30"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-2 shadow-2xl">
                <div className="flex flex-col md:flex-row gap-2">
                  <div className="flex-1 flex items-center px-6 py-4 bg-slate-700/30 rounded-2xl border border-slate-600/30 focus-within:border-purple-500/50 transition">
                    <Search className="w-5 h-5 text-purple-400 mr-3" />
                    <input
                      type="text"
                      placeholder="Frontend, Designer, Marketing..."
                      className="bg-transparent flex-1 outline-none text-white placeholder-gray-400"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                    />
                  </div>

                  <div className="flex gap-2">
                    <div className="flex items-center px-4 py-4 bg-slate-700/30 rounded-2xl border border-slate-600/30 cursor-pointer hover:border-purple-500/50 transition">
                      <MapPin className="w-5 h-5 text-purple-400 mr-2" />
                      <select
                        className="bg-transparent outline-none text-white cursor-pointer"
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                      >
                        <option className="bg-slate-800">Все города</option>
                        <option className="bg-slate-800">Ташкент</option>
                        <option className="bg-slate-800">Самарканд</option>
                        <option className="bg-slate-800">Бухара</option>
                      </select>
                    </div>

                    <button
                      onClick={handleSearch}
                      className="px-8 py-4 bg-gradient-to-r bg-slate-700/30 border border-slate-600/30 text-white rounded-2xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all flex items-center space-x-2"
                    >
                      <span>Найти</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
              {[
                {
                  number: "200+",
                  label: "Активных стажировок",
                  icon: Briefcase,
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  number: "50+",
                  label: "Топовых компаний",
                  icon: Building2,
                  color: "from-purple-500 to-pink-500",
                },
                {
                  number: "1000+",
                  label: "Успешных студентов",
                  icon: Users,
                  color: "from-orange-500 to-red-500",
                },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="relative group">
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition`}
                    ></div>
                    <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600/50 transition">
                      <Icon
                        className={`w-8 h-8 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3 mx-auto`}
                      />
                      <div className="text-3xl font-bold text-white mb-1">
                        {stat.number}
                      </div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Categories with Parallax Effect */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-white mb-4">
            Популярные направления
          </h3>
          <p className="text-gray-800 text-lg">
            Выбери сферу и начни свой путь
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.name;
            return (
              <button
                key={index}
                onClick={() =>
                  setSelectedCategory(isSelected ? "Все" : category.name)
                }
                className={`group relative overflow-hidden rounded-3xl p-6 transition-all duration-500 transform hover:-translate-y-2 ${
                  isSelected ? "scale-105" : "hover:scale-105"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition`}
                ></div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition"></div>

                {isSelected && (
                  <div className="absolute top-2 right-2 bg-white rounded-full p-1">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  </div>
                )}

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="font-bold text-white mb-1">{category.name}</h4>
                  <p className="text-sm text-white/80">
                    {category.jobs} вакансий
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filters & Jobs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h3 className="text-3xl font-bold text-white mb-2">
              Актуальные стажировки
            </h3>
            <p className="text-gray-800">
              Найдено{" "}
              <span className="text-purple-400 font-semibold">
                {filteredInternships.length}
              </span>{" "}
              предложений
            </p>
          </div>

          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center px-5 py-3 rounded-xl font-medium transition-all ${
                showFilters
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-purple-500/50"
                  : "bg-slate-800/50 border border-slate-700/50 text-gray-300 hover:border-purple-500/50"
              }`}
            >
              <Filter className="w-4 h-4 mr-2" />
              Фильтры
              <ChevronDown
                className={`w-4 h-4 ml-2 transition-transform ${
                  showFilters ? "rotate-180" : ""
                }`}
              />
            </button>

            <select
              className="px-5 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-gray-300 hover:border-purple-500/50 transition outline-none cursor-pointer"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option className="bg-slate-800">Все типы</option>
              <option className="bg-slate-800">Полный день</option>
              <option className="bg-slate-800">Гибрид</option>
              <option className="bg-slate-800">Удаленно</option>
            </select>

            {(searchQuery ||
              selectedCategory !== "Все" ||
              selectedLocation !== "Все города" ||
              selectedType !== "Все типы") && (
              <button
                onClick={resetFilters}
                className="px-5 py-3 bg-red-500/20 border border-red-500/50 text-red-400 rounded-xl font-medium hover:bg-red-500/30 transition flex items-center"
              >
                <X className="w-4 h-4 mr-2" />
                Сбросить
              </button>
            )}
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInternships.map((job) => {
            const isSaved = savedJobs.includes(job.id);
            const isApplied = appliedJobs.includes(job.id);

            return (
              <div
                key={job.id}
                className="group relative bg-slate-800/30 backdrop-blur-xl border border-slate-700/50 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                {/* Badges */}
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  {job.featured && (
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-lg">
                      <Star className="w-3 h-3 mr-1" />
                      ТОП
                    </div>
                  )}
                  {job.urgent && (
                    <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-lg animate-pulse">
                      <Zap className="w-3 h-3 mr-1" />
                      Срочно
                    </div>
                  )}
                  {job.remote && (
                    <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-lg">
                      <Globe className="w-3 h-3 mr-1" />
                      Удаленно
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleSaveJob(job.id)}
                  className="absolute top-4 right-4 z-10 p-2 bg-slate-900/50 backdrop-blur-sm rounded-full hover:bg-slate-900/80 transition"
                >
                  <Bookmark
                    className={`w-5 h-5 ${
                      isSaved
                        ? "fill-purple-500 text-purple-500"
                        : "text-gray-400"
                    }`}
                  />
                </button>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-5xl">{job.logo}</div>
                    <div className="flex items-center bg-green-500/20 px-3 py-1.5 rounded-xl border border-green-500/30">
                      <Star className="w-4 h-4 text-green-400 mr-1 fill-green-400" />
                      <span className="text-sm font-bold text-green-400">
                        {job.rating}
                      </span>
                    </div>
                  </div>

                  <h4 className="font-bold text-xl text-white mb-2 group-hover:text-purple-400 transition line-clamp-1">
                    {job.title}
                  </h4>

                  <div className="flex items-center text-gray-400 text-sm mb-4">
                    <Building2 className="w-4 h-4 mr-2" />
                    {job.company}
                  </div>

                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.requirements.slice(0, 3).map((req, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-medium rounded-lg"
                      >
                        {req}
                      </span>
                    ))}
                    {job.requirements.length > 3 && (
                      <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-medium rounded-lg">
                        +{job.requirements.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4 pb-4 border-b border-slate-700/50">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1 text-purple-400" />
                      {job.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1 text-purple-400" />
                      {job.type}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-white font-bold">
                      <DollarSign className="w-5 h-5 mr-1 text-green-400" />
                      <span className="text-sm">
                        {job.salary.split(" - ")[0]}
                      </span>
                    </div>
                    <div className="flex items-center text-gray-400 text-xs">
                      <Users className="w-4 h-4 mr-1" />
                      {job.applicants} кандидатов
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedJob(job)}
                      className="flex-1 px-4 py-3 bg-slate-700/50 border border-slate-600/50 text-white rounded-xl font-semibold hover:bg-slate-700 transition"
                    >
                      Подробнее
                    </button>
                    <button
                      onClick={() => handleApplyJob(job.id)}
                      disabled={isApplied}
                      className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all ${
                        isApplied
                          ? "bg-green-500/20 border border-green-500/50 text-green-400 cursor-not-allowed"
                          : "bg-gradient-to-r from-blue-500 to-purple-300 text-white hover:shadow-lg hover:shadow-purple-500/50 transform hover:scale-105"
                      }`}
                    >
                      {isApplied ? "Отправлено ✓" : "Откликнуться"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredInternships.length === 0 && (
          <div className="text-center py-20">
            <div className="text-8xl mb-6 opacity-50">🔍</div>
            <h4 className="text-2xl font-bold text-white mb-3">
              Ничего не найдено
            </h4>
            <p className="text-gray-400 mb-6">
              Попробуйте изменить параметры поиска
            </p>
            <button
              onClick={resetFilters}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-300 text-white rounded-xl font-semibold hover:shadow-lg transition"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </section>

      {/* Job Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative border border-slate-700">
            <button
              onClick={() => setSelectedJob(null)}
              className="sticky top-4 right-4 float-right p-2 bg-slate-700 rounded-full hover:bg-slate-600 transition z-10"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            <div className="p-8">
              <div className="flex items-start gap-6 mb-6">
                <div className="text-6xl">{selectedJob.logo}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-3xl font-bold text-white">
                      {selectedJob.title}
                    </h3>
                    <div className="flex items-center bg-green-500/20 px-3 py-1.5 rounded-xl border border-green-500/30">
                      <Star className="w-4 h-4 text-green-400 mr-1 fill-green-400" />
                      <span className="text-sm font-bold text-green-400">
                        {selectedJob.rating}
                      </span>
                    </div>
                  </div>
                  <p className="text-xl text-purple-400 mb-3">
                    {selectedJob.company}
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {selectedJob.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {selectedJob.type}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {selectedJob.applicants} кандидатов
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-2xl p-6 mb-6">
                <div className="flex items-center text-2xl font-bold text-white mb-2">
                  <DollarSign className="w-6 h-6 text-green-400 mr-2" />
                  {selectedJob.salary}
                </div>
                <p className="text-gray-400 text-sm">Конкурентная зарплата</p>
              </div>

              <div className="mb-6">
                <h4 className="text-xl font-bold text-white mb-3">Описание</h4>
                <p className="text-gray-300 leading-relaxed">
                  {selectedJob.description}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="text-xl font-bold text-white mb-3">
                  Требования
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.requirements.map((req, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-xl font-medium"
                    >
                      {req}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xl font-bold text-white mb-3">
                  Обязанности
                </h4>
                <ul className="space-y-2">
                  {selectedJob.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-xl font-bold text-white mb-3">
                  Что мы предлагаем
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {selectedJob.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="flex items-center bg-purple-500/10 border border-purple-500/30 rounded-xl p-3"
                    >
                      <Sparkles className="w-5 h-5 text-purple-400 mr-2" />
                      <span className="text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleSaveJob(selectedJob.id)}
                  className={`px-6 py-3 rounded-xl font-semibold transition flex items-center ${
                    savedJobs.includes(selectedJob.id)
                      ? "bg-purple-500/20 border border-purple-500/50 text-purple-400"
                      : "bg-slate-700/50 border border-slate-600/50 text-white hover:bg-slate-700"
                  }`}
                >
                  <Bookmark
                    className={`w-5 h-5 mr-2 ${
                      savedJobs.includes(selectedJob.id)
                        ? "fill-purple-400"
                        : ""
                    }`}
                  />
                  {savedJobs.includes(selectedJob.id)
                    ? "Сохранено"
                    : "Сохранить"}
                </button>
                <button className="px-6 py-3 bg-slate-700/50 border border-slate-600/50 text-white rounded-xl font-semibold hover:bg-slate-700 transition flex items-center">
                  <Share2 className="w-5 h-5 mr-2" />
                  Поделиться
                </button>
                <button
                  onClick={() => handleApplyJob(selectedJob.id)}
                  disabled={appliedJobs.includes(selectedJob.id)}
                  className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center ${
                    appliedJobs.includes(selectedJob.id)
                      ? "bg-green-500/20 border border-green-500/50 text-green-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105"
                  }`}
                >
                  <Send className="w-5 h-5 mr-2" />
                  {appliedJobs.includes(selectedJob.id)
                    ? "Заявка отправлена ✓"
                    : "Откликнуться сейчас"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative bg-slate-900/50 backdrop-blur-xl border-t border-slate-800 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="  bg-gradient-to-r from-[#2f2f2f] to-[#3a3a3a]  p-2 rounded-2xl">
                  <Zap className="w-5 h-5 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white">Job Starter</h3>
              </div>
              <p className="text-gray-300 text-sm mb-4">
                Твой путь к успешной карьере начинается здесь. Находи лучшие
                стажировки и развивайся вместе с нами!
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.google.com/"
                  className="p-2 bg-slate-800 rounded-xl hover:bg-slate-700 transition"
                >
                  <Globe className="w-6 h-6 text-gray-400" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-slate-800 rounded-xl hover:bg-slate-700 transition"
                >
                  <Camera className="w-6 h-6 text-gray-400" />
                </a>
                <a
                  href="https://t.me/abdurashid0607"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-800 rounded-xl hover:bg-slate-700 transition"
                >
                  <img className=" w-7" src={Tg} alt="" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Компания</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    О нас
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Карьера
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Блог
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Новости
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Поддержка</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Контакты
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Помощь
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Политика
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Для компаний</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Разместить вакансию
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Тарифы
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Партнерство
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    API
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-gray-300 text-sm">
              © 2025 Job Starter. Все права защищены. Сделано с ❤️ в Узбекистане
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideIn {
          animation: slideIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
};

export default JobStarter;