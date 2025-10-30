// src/components/Jobs.jsx
import React, { useState, useEffect } from "react";
import {
  Search,
  Briefcase,
  Code,
  Palette,
  TrendingUp,
  Heart,
  Camera,
  Zap,
  MapPin,
  Clock,
  DollarSign,
  Star,
  Filter,
  ChevronDown,
  Users,
  Building2,
  Award,
  X,
  Send,
  Bookmark,
  Share2,
  ArrowRight,
  Sparkles,
  TrendingDown,
  Globe,
  CheckCircle2,
  Bell,
  Menu,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./useAuthContext.jsx";

const Jobs = () => {
  const { user, logout: authLogout } = useAuth();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [selectedLocation, setSelectedLocation] = useState("Все города");
  const [selectedType, setSelectedType] = useState("Все типы");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Logout wrapper that is actually used (ESLint won't complain)
  const handleLogout = () => {
    if (authLogout) {
      authLogout();
    }
    navigate("/login");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    { name: "Все", icon: Briefcase },
    { name: "Frontend", icon: Code },
    { name: "Design", icon: Palette },
    { name: "Marketing", icon: TrendingUp },
    { name: "Backend", icon: Briefcase },
    { name: "HR", icon: Heart },
    { name: "SMM", icon: Camera },
  ];

  const internships = [
    {
      id: 1,
      title: "Frontend Developer стажер",
      company: "TechCorp",
      location: "Ташкент",
      type: "Полный день",
      salary: "1,500,000 - 2,500,000 сум",
      category: "Frontend",
      description:
        "Разработка современных веб-приложений на React. Работа с командой опытных разработчиков, участие в создании интерфейсов для крупных проектов.",
      requirements: ["React", "JavaScript", "CSS", "Git", "TypeScript"],
      logo: "🚀",
      rating: 4.8,
      applicants: 24,
      featured: true,
      urgent: false,
      remote: false,
    },
    {
      id: 2,
      title: "UI/UX Designer стажировка",
      company: "DesignStudio",
      location: "Самарканд",
      type: "Гибрид",
      salary: "1,200,000 - 2,000,000 сум",
      category: "Design",
      description:
        "Создание интерфейсов для мобильных приложений и веб-сервисов. Работа с современными инструментами дизайна.",
      requirements: ["Figma", "Adobe XD", "Sketch", "Prototyping"],
      logo: "🎨",
      rating: 4.9,
      applicants: 18,
      featured: true,
      urgent: false,
      remote: true,
    },
    {
      id: 3,
      title: "Digital Marketing стажер",
      company: "MarketPro",
      location: "Ташкент",
      type: "Удаленно",
      salary: "1,000,000 - 1,800,000 сум",
      category: "Marketing",
      description:
        "Управление рекламными кампаниями в социальных сетях. Анализ метрик и оптимизация рекламы.",
      requirements: ["SMM", "Analytics", "Контент", "Targeting"],
      logo: "📊",
      rating: 4.6,
      applicants: 31,
      featured: false,
      urgent: true,
      remote: true,
    },
    {
      id: 4,
      title: "Backend разработчик стажер",
      company: "DataSystems",
      location: "Бухара",
      type: "Полный день",
      salary: "1,800,000 - 2,800,000 сум",
      category: "Backend",
      description:
        "Разработка серверной части веб-приложений. Работа с базами данных и API.",
      requirements: ["Node.js", "Python", "SQL", "REST API", "Docker"],
      logo: "⚙️",
      rating: 4.7,
      applicants: 15,
      featured: true,
      urgent: false,
      remote: false,
    },
    {
      id: 5,
      title: "HR стажер",
      company: "PeopleFirst",
      location: "Ташкент",
      type: "Гибрид",
      salary: "1,000,000 - 1,500,000 сум",
      category: "HR",
      description: "Помощь в подборе персонала и адаптации новых сотрудников.",
      requirements: ["Коммуникация", "Excel", "HR-аналитика", "Английский"],
      logo: "👥",
      rating: 4.5,
      applicants: 22,
      featured: false,
      urgent: false,
      remote: false,
    },
    {
      id: 6,
      title: "SMM-специалист стажер",
      company: "SocialBoost",
      location: "Ташкент",
      type: "Удаленно",
      salary: "900,000 - 1,600,000 сум",
      category: "SMM",
      description: "Ведение социальных сетей и создание контента для брендов.",
      requirements: ["Instagram", "Telegram", "Canva", "Копирайтинг"],
      logo: "📱",
      rating: 4.4,
      applicants: 28,
      featured: false,
      urgent: true,
      remote: true,
    },
  ];

  // Filtrlangan ro'yxat — ishlatiladi
  const filteredInternships = internships.filter((job) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q);
    const matchesCategory =
      selectedCategory === "Все" || job.category === selectedCategory;
    const matchesLocation =
      selectedLocation === "Все города" || job.location === selectedLocation;
    const matchesType =
      selectedType === "Все типы" || job.type === selectedType;
    return matchesSearch && matchesCategory && matchesLocation && matchesType;
  });

  const handleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs((prev) => prev.filter((id) => id !== jobId));
    } else {
      setSavedJobs((prev) => [...prev, jobId]);
    }
  };

  const handleApplyJob = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs((prev) => [...prev, jobId]);
      setShowSuccessMessage(true);
      setTimeout(() => {
        setShowSuccessMessage(false);
        setSelectedJob(null);
      }, 2000);
    }
  };

  // Search function called on Enter
  const handleSearch = (e) => {
    if (e?.key === "Enter") {
      // Just a console log — kept purposely simple
      console.log("Searching for:", searchQuery);
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("Все");
    setSelectedLocation("Все города");
    setSelectedType("Все типы");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-slate-900 text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div
          className={`flex items-center justify-between mb-8 transition-all ${
            scrolled ? "backdrop-blur-sm bg-slate-900/40 rounded-xl p-4" : ""
          }`}
        >
                  <div>
                      <div className="mb-8">
                                  <Link
                                    to="/"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/30 text-cyan-300 hover:text-cyan-200 transition-all duration-300 text-sm group"
                                  >
                                    <svg
                                      className="w-4 h-4 transition-transform group-hover:-translate-x-1 duration-300"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                      />
                                    </svg>
                                    Bosh sahifaga qaytish
                                  </Link>
                                </div>
            <h3 className="text-3xl font-bold mb-1">Актуальные стажировки</h3>
            <p className="text-gray-400">
              Найдено{" "}
              <span className="text-purple-400 font-semibold">
                {filteredInternships.length}
              </span>{" "}
              предложений
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
                placeholder="Поиск вакансий или компаний..."
                className="pl-10 pr-4 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-sm outline-none"
              />
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
            </div>

            <button
              onClick={() => setShowFilters((prev) => !prev)}
              className={`flex items-center px-4 py-2 rounded-xl font-medium transition-all ${
                showFilters
                  ? "bg-gradient-to-r from-blue-500 to-purple-500"
                  : "bg-slate-800/50 border border-slate-700/50"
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
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl text-sm outline-none"
            >
              <option>Все типы</option>
              <option>Полный день</option>
              <option>Гибрид</option>
              <option>Удаленно</option>
            </select>

            {(searchQuery ||
              selectedCategory !== "Все" ||
              selectedLocation !== "Все города" ||
              selectedType !== "Все типы") && (
              <button
                onClick={resetFilters}
                className="px-3 py-2 bg-red-600/20 border border-red-500 rounded-xl text-sm"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filters area (visible if showFilters) */}
        {showFilters && (
          <div className="mb-6 p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
            <div className="flex gap-3 flex-wrap mb-3">
              {categories.map((c) => {
                const Icon = c.icon;
                const active = selectedCategory === c.name;
                return (
                  <button
                    key={c.name}
                    onClick={() => setSelectedCategory(c.name)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                      active
                        ? "bg-purple-500/20 border border-purple-400"
                        : "bg-slate-900/30 border border-slate-700/40"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {c.name}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="px-4 py-2 bg-slate-800/50 rounded-xl"
              >
                <option>Все города</option>
                <option>Ташкент</option>
                <option>Самарканд</option>
                <option>Бухара</option>
              </select>

              <button
                onClick={() => {
                  setSelectedLocation("Ташкент");
                  setSelectedType("Полный день");
                }}
                className="px-4 py-2 bg-slate-700/50 rounded-xl"
              >
                Применить быстрые
              </button>
            </div>
          </div>
        )}

        {/* Jobs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInternships.map((job) => {
            const isSaved = savedJobs.includes(job.id);
            const isApplied = appliedJobs.includes(job.id);

            return (
              <div
                key={job.id}
                className="group relative bg-slate-800/30 backdrop-blur-xl border border-slate-700/50 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all"
              >
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  {job.featured && (
                    <div className="bg-yellow-500 text-black text-xs font-bold px-3 py-1.5 rounded-full">
                      ТОП
                    </div>
                  )}
                  {job.urgent && (
                    <div className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      Срочно
                    </div>
                  )}
                  {job.remote && (
                    <div className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      Удаленно
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleSaveJob(job.id)}
                  className="absolute top-4 right-4 z-10 p-2 bg-slate-900/50 rounded-full"
                >
                  <Bookmark
                    className={`w-5 h-5 ${
                      isSaved ? "text-purple-400" : "text-gray-400"
                    }`}
                  />
                </button>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-5xl">{job.logo}</div>
                    <div className="flex items-center bg-green-500/10 px-3 py-1.5 rounded-xl">
                      <Star className="w-4 h-4 mr-1" />
                      <span className="text-sm font-bold">{job.rating}</span>
                    </div>
                  </div>

                  <h4 className="font-bold text-xl text-white mb-2 group-hover:text-purple-400 transition line-clamp-1">
                    <Link
                      to="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedJob(job);
                      }}
                    >
                      {job.title}
                    </Link>
                  </h4>

                  <div className="flex items-center text-gray-400 text-sm mb-4">
                    <Building2 className="w-4 h-4 mr-2" />
                    {job.company}
                  </div>

                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.requirements?.slice(0, 3).map((req, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs rounded-lg"
                      >
                        {req}
                      </span>
                    ))}
                    {job.requirements && job.requirements.length > 3 && (
                      <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs rounded-lg">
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
                      className="flex-1 px-4 py-3 bg-slate-700/50 rounded-xl font-semibold"
                    >
                      Подробнее
                    </button>
                    <button
                      onClick={() => handleApplyJob(job.id)}
                      disabled={isApplied}
                      className={`flex-1 px-4 py-3 rounded-xl font-semibold ${
                        isApplied
                          ? "bg-green-500/20 text-green-400"
                          : "bg-gradient-to-r from-blue-500 to-purple-300 text-white"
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
            <h4 className="text-2xl font-bold mb-3">Ничего не найдено</h4>
            <p className="text-gray-400 mb-6">
              Попробуйте изменить параметры поиска
            </p>
            <button
              onClick={resetFilters}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-300 text-white rounded-xl"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </section>

      {/* Modal: job details (uses selectedJob so ESLint sees it used) */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-slate-900 rounded-2xl p-6 w-full max-w-2xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{selectedJob.title}</h3>
                <p className="text-sm text-gray-400">
                  {selectedJob.company} • {selectedJob.location}
                </p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-2 bg-slate-800 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-gray-300 mb-4">{selectedJob.description}</p>

            <div className="flex gap-2 flex-wrap mb-4">
              {selectedJob.requirements?.map((r, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-slate-800/40 rounded-lg text-sm"
                >
                  {r}
                </span>
              ))}
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  handleSaveJob(selectedJob.id);
                  setSelectedJob(null);
                }}
                className="px-4 py-2 bg-slate-700 rounded-xl"
              >
                Сохранить
              </button>
              <button
                onClick={() => {
                  handleApplyJob(selectedJob.id);
                }}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-300 text-white rounded-xl"
              >
                Откликнуться
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success toast (so showSuccessMessage is used) */}
      {showSuccessMessage && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-xl shadow-lg">
          Заявка успешно отправлена!
        </div>
      )}

      {/* Simple header-right area showing user and logout so `user` and `handleLogout` used */}
      <div className="fixed top-6 right-6 z-40 flex items-center gap-3">
        {user ? (
          <>
            <div className="bg-slate-800/60 px-3 py-2 rounded-xl text-sm">
              {user.email || user.name || "Профиль"}
            </div>
            <button
              onClick={handleLogout}
              className="px-3 py-2 bg-red-600/80 rounded-xl text-sm"
            >
              Выйти
            </button>
          </>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="px-3 py-2 bg-blue-600/80 rounded-xl text-sm"
          >
            Войти
          </button>
        )}
      </div>
    </div>
  );
};

export default Jobs;
