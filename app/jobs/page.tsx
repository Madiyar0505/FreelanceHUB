"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Search,
  Filter,
  MapPin,
  Clock,
  DollarSign,
  Briefcase,
  Building2,
  ArrowRight,
  Star,
  Bookmark
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "Все категории" },
    { id: "development", name: "Разработка" },
    { id: "design", name: "Дизайн" },
    { id: "marketing", name: "Маркетинг" },
    { id: "content", name: "Контент" },
    { id: "other", name: "Другое" }
  ];

  const jobs = [
    {
      title: "Senior Frontend Developer",
      company: "TechCorp",
      location: "Алматы",
      type: "Полный день",
      salary: "$3,000 - $5,000",
      category: "development",
      description: "Ищем опытного Frontend разработчика для работы над крупным проектом. Требуется опыт работы с React, TypeScript и современными инструментами разработки.",
      requirements: [
        "5+ лет опыта в разработке",
        "Опыт работы с React и TypeScript",
        "Знание современных инструментов разработки",
        "Опыт работы в команде"
      ],
      postedAt: "2 дня назад",
      rating: 4.8
    },
    {
      title: "UI/UX Designer",
      company: "DesignStudio",
      location: "Удаленно",
      type: "Полный день",
      salary: "$2,500 - $4,000",
      category: "design",
      description: "Требуется опытный UI/UX дизайнер для создания современных интерфейсов. Работа над проектами для крупных клиентов.",
      requirements: [
        "3+ лет опыта в UI/UX дизайне",
        "Опыт работы с Figma",
        "Портфолио с современными проектами",
        "Знание принципов UX"
      ],
      postedAt: "1 неделя назад",
      rating: 4.6
    },
    {
      title: "Digital Marketing Manager",
      company: "MarketingPro",
      location: "Алматы",
      type: "Полный день",
      salary: "$2,000 - $3,500",
      category: "marketing",
      description: "Ищем опытного маркетолога для управления digital-маркетингом. Работа с социальными сетями, контент-маркетинг, SEO.",
      requirements: [
        "3+ лет опыта в digital-маркетинге",
        "Опыт работы с социальными сетями",
        "Знание SEO и контент-маркетинга",
        "Опыт работы с аналитикой"
      ],
      postedAt: "3 дня назад",
      rating: 4.7
    },
    {
      title: "Content Writer",
      company: "ContentHub",
      location: "Удаленно",
      type: "Частичная занятость",
      salary: "$1,500 - $2,500",
      category: "content",
      description: "Требуется опытный копирайтер для создания качественного контента. Работа над блогами, статьями и социальными сетями.",
      requirements: [
        "2+ лет опыта в копирайтинге",
        "Опыт работы с SEO-текстами",
        "Грамотность и внимательность",
        "Умение работать в срок"
      ],
      postedAt: "5 дней назад",
      rating: 4.5
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-purple-500/10">
      <MainNav />
      <div className="container py-12 pt-24 relative">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(white,transparent_70%)] pointer-events-none" />
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 mb-4">
            Вакансии
          </h1>
          <p className="text-muted-foreground text-lg">
            Найдите работу своей мечты
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Поиск вакансий..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                    selectedCategory === category.id
                      ? "bg-primary text-white"
                      : "bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-semibold mb-2">{job.title}</h2>
                  <div className="flex items-center gap-4 text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      <span>{job.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      <span>{job.salary}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{job.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.requirements.map((req, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      <span>{job.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{job.postedAt}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
                    <Bookmark className="h-5 w-5" />
                  </button>
                  <button className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                    Откликнуться
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredJobs.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground text-lg">
              По вашему запросу ничего не найдено. Попробуйте изменить параметры поиска.
            </p>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <h2 className="text-2xl font-semibold mb-4">Хотите разместить вакансию?</h2>
          <p className="text-muted-foreground mb-6">
            Разместите вашу вакансию на нашей платформе и найдите лучших специалистов
          </p>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
            Разместить вакансию
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
} 