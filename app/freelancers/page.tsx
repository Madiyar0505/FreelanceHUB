"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Link from "next/link";
import { ArrowUpDown, Briefcase, Filter, MapPin, Search, Star, User, Clock, Languages, Heart, MessageSquare, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Add type definition at the top after imports
interface Freelancer {
  id: number;
  name: string;
  title: string;
  location: string;
  hourlyRate: string;
  description: string;
  skills: string[];
  rating: number;
  reviews: number;
  completedProjects: number;
  avatar: string;
  verified?: boolean;
  languages?: string[];
  availability?: string;
  responseTime?: string;
  successRate?: number;
  topSkills?: string[];
  education?: string;
  experience?: string;
}

export default function FreelancersPage() {
  // Update the freelancers array type
  const freelancers: Freelancer[] = [
    {
      id: 1,
      name: "Алексей Петров",
      title: "Full-Stack Разработчик",
      location: "Москва, Россия",
      hourlyRate: "2000 ₽/час",
      description: "Опытный Full-Stack разработчик с более чем 5-летним опытом работы с React, Node.js и MongoDB. Специализируюсь на создании высокопроизводительных веб-приложений.",
      skills: ["React", "Node.js", "MongoDB", "TypeScript", "AWS"],
      rating: 4.9,
      reviews: 47,
      completedProjects: 68,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      verified: true,
      languages: ["Русский", "English"],
      availability: "Доступен",
      responseTime: "1-2 часа",
      successRate: 95,
      topSkills: ["Web Development", "Backend Development", "API Integration"],
      education: "МГУ, Компьютерные науки",
      experience: "5+ лет"
    },
    {
      id: 2,
      name: "Мария Иванова",
      title: "UI/UX Дизайнер",
      location: "Санкт-Петербург, Россия",
      hourlyRate: "1800 ₽/час",
      description: "Креативный UI/UX дизайнер с опытом создания интуитивно понятных и эстетически привлекательных интерфейсов для веб и мобильных приложений.",
      skills: ["Figma", "Adobe XD", "Sketch", "Prototyping", "User Research"],
      rating: 4.8,
      reviews: 32,
      completedProjects: 45,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      verified: true,
      languages: ["Русский", "English", "Deutsch"],
      availability: "Занят до 25 марта",
      responseTime: "< 1 час",
      successRate: 98,
      topSkills: ["UI Design", "UX Research", "Mobile Design"],
      education: "СПБГУ, Дизайн",
      experience: "4+ года"
    },
    {
      id: 3,
      name: "Дмитрий Сидоров",
      title: "SEO Специалист",
      location: "Екатеринбург, Россия",
      hourlyRate: "1500 ₽/час",
      description: "SEO специалист с 7-летним опытом работы. Помогаю бизнесам увеличивать органический трафик и улучшать позиции в поисковых системах.",
      skills: ["SEO", "Google Analytics", "Яндекс.Метрика", "Контент-маркетинг", "Keyword Research"],
      rating: 4.7,
      reviews: 28,
      completedProjects: 52,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      id: 4,
      name: "Елена Смирнова",
      title: "Копирайтер",
      location: "Новосибирск, Россия",
      hourlyRate: "1200 ₽/час",
      description: "Профессиональный копирайтер с опытом создания контента для различных ниш. Специализируюсь на написании продающих текстов и SEO-статей.",
      skills: ["Копирайтинг", "SEO-тексты", "Рерайтинг", "Продающие тексты", "Контент-стратегия"],
      rating: 4.9,
      reviews: 41,
      completedProjects: 93,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      id: 5,
      name: "Игорь Козлов",
      title: "Mobile Developer",
      location: "Казань, Россия",
      hourlyRate: "2200 ₽/час",
      description: "Разработчик мобильных приложений для iOS и Android с использованием React Native и Flutter. Создаю нативные и кроссплатформенные приложения.",
      skills: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
      rating: 4.6,
      reviews: 19,
      completedProjects: 27,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      id: 6,
      name: "Анна Николаева",
      title: "Графический дизайнер",
      location: "Москва, Россия",
      hourlyRate: "1700 ₽/час",
      description: "Графический дизайнер с опытом создания брендинга, логотипов, печатной продукции и иллюстраций. Помогаю бизнесам выделяться через визуальные коммуникации.",
      skills: ["Adobe Illustrator", "Adobe Photoshop", "Логотипы", "Брендинг", "Иллюстрация"],
      rating: 4.8,
      reviews: 36,
      completedProjects: 64,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80 dark:from-background dark:to-background/80">
      <div className="container py-8 pt-24">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
        >
          <div>
            <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-primary/70">
              Фрилансеры
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Найдите талантливых специалистов для вашего проекта
            </p>
          </div>
          <Link href="/projects/create">
            <Button className="relative group px-6 py-2 h-10 overflow-hidden">
              <span className="relative z-10 font-medium">Опубликовать проект</span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-500 to-primary" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-1 space-y-6"
          >
            <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-xl border border-gray-200/20 dark:border-gray-800/20 p-6 space-y-6 shadow-lg shadow-primary/5">
              <div className="font-medium flex items-center text-lg">
                <Filter className="mr-2 h-5 w-5 text-primary" />
                Фильтры
              </div>
              
              <div className="space-y-3">
                <Label className="text-base">Специализация</Label>
                <Select defaultValue="all">
                  <SelectTrigger className="relative group bg-white/50 dark:bg-gray-900/50 border-gray-200/20 dark:border-gray-800/20 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    <SelectValue placeholder="Все специализации" className="relative z-10" />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <motion.div
                        animate={{ rotate: 180 }}
                        transition={{ duration: 0.3 }}
                        className="text-primary"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.div>
                    </div>
                  </SelectTrigger>
                  <SelectContent className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-gray-200/20 dark:border-gray-800/20">
                    <SelectItem 
                      value="all" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Все специализации</span>
                    </SelectItem>
                    <SelectItem 
                      value="development" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Разработка</span>
                    </SelectItem>
                    <SelectItem 
                      value="design" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Дизайн</span>
                    </SelectItem>
                    <SelectItem 
                      value="marketing" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Маркетинг</span>
                    </SelectItem>
                    <SelectItem 
                      value="writing" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Копирайтинг</span>
                    </SelectItem>
                    <SelectItem 
                      value="seo" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">SEO и SMM</span>
                    </SelectItem>
                    <SelectItem 
                      value="translation" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Переводы</span>
                    </SelectItem>
                    <SelectItem 
                      value="video" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Видео и анимация</span>
                    </SelectItem>
                    <SelectItem 
                      value="audio" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Аудио и музыка</span>
                    </SelectItem>
                    <SelectItem 
                      value="business" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Бизнес и консалтинг</span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-3">
                <Label className="text-base">Ставка в час (₽)</Label>
                <div className="pt-4 pb-2">
                  <Slider defaultValue={[0, 3000]} min={0} max={5000} step={100} className="[&>span:first-child]:bg-primary" />
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>0 ₽</span>
                  <span>5000 ₽</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <Label className="text-base">Опыт работы</Label>
                <Select defaultValue="any">
                  <SelectTrigger className="bg-white/50 dark:bg-gray-900/50 border-gray-200/20 dark:border-gray-800/20">
                    <SelectValue placeholder="Любой опыт" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Любой опыт</SelectItem>
                    <SelectItem value="1">1+ год</SelectItem>
                    <SelectItem value="2">2+ года</SelectItem>
                    <SelectItem value="3">3+ года</SelectItem>
                    <SelectItem value="5">5+ лет</SelectItem>
                    <SelectItem value="10">10+ лет</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-3">
                <Label className="text-base">Язык общения</Label>
                <div className="space-y-2">
                  {[
                    { label: "Русский", value: "ru" },
                    { label: "English", value: "en" },
                    { label: "Deutsch", value: "de" },
                    { label: "Français", value: "fr" },
                    { label: "Español", value: "es" },
                  ].map((lang) => (
                    <div key={lang.value} className="flex items-center space-x-2">
                      <Checkbox id={`lang-${lang.value}`} className="text-primary border-gray-200/20 dark:border-gray-800/20" />
                      <Label htmlFor={`lang-${lang.value}`} className="font-normal cursor-pointer">
                        {lang.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-3">
                <Label className="text-base">Доступность</Label>
                <div className="space-y-2">
                  {[
                    { label: "Доступен сейчас", value: "available" },
                    { label: "Доступен для интервью", value: "interview" },
                    { label: "Открыт к предложениям", value: "open" },
                  ].map((status) => (
                    <div key={status.value} className="flex items-center space-x-2">
                      <Checkbox id={`status-${status.value}`} className="text-primary border-gray-200/20 dark:border-gray-800/20" />
                      <Label htmlFor={`status-${status.value}`} className="font-normal cursor-pointer">
                        {status.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <Button className="w-full bg-gradient-to-r from-primary via-purple-500 to-primary hover:from-purple-600 hover:via-primary hover:to-purple-600 transition-all duration-500">
                Применить фильтры
              </Button>
            </div>
          </motion.div>
          
          {/* Freelancers List */}
          <div className="md:col-span-3 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
            >
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-3 h-4 w-4 text-primary" />
                <Input 
                  placeholder="Поиск фрилансеров..." 
                  className="pl-10 bg-white/50 dark:bg-gray-900/50 border-gray-200/20 dark:border-gray-800/20 backdrop-blur-xl" 
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Select defaultValue="rating">
                  <SelectTrigger className="relative group w-full sm:w-[180px] bg-white/50 dark:bg-gray-900/50 border-gray-200/20 dark:border-gray-800/20 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    <SelectValue placeholder="Сортировка" className="relative z-10" />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <motion.div
                        animate={{ rotate: 180 }}
                        transition={{ duration: 0.3 }}
                        className="text-primary"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.div>
                    </div>
                  </SelectTrigger>
                  <SelectContent className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-gray-200/20 dark:border-gray-800/20">
                    <SelectItem 
                      value="rating" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10 flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        По рейтингу
                      </span>
                    </SelectItem>
                    <SelectItem 
                      value="rate-high" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10 flex items-center gap-2">
                        <ArrowUpDown className="h-4 w-4 text-primary" />
                        Ставка (по убыванию)
                      </span>
                    </SelectItem>
                    <SelectItem 
                      value="rate-low" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10 flex items-center gap-2">
                        <ArrowUpDown className="h-4 w-4 text-primary rotate-180" />
                        Ставка (по возрастанию)
                      </span>
                    </SelectItem>
                    <SelectItem 
                      value="projects" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10 flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-primary" />
                        По числу проектов
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </motion.div>
            
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="w-full grid grid-cols-3 mb-6 bg-white/50 dark:bg-gray-900/50 border border-gray-200/20 dark:border-gray-800/20 rounded-xl p-1">
                <TabsTrigger value="all" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
                  Все фрилансеры
                </TabsTrigger>
                <TabsTrigger value="recommended" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
                  Рекомендуемые
                </TabsTrigger>
                <TabsTrigger value="saved" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
                  Сохраненные
                </TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <motion.div 
                  variants={container}
                  initial="hidden"
                  animate="show"
                  className="space-y-4"
                >
                  {freelancers.map((freelancer) => (
                    <motion.div 
                      key={freelancer.id} 
                      variants={item}
                      className="group bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-xl border border-gray-200/20 dark:border-gray-800/20 p-6 hover:border-primary/50 transition-all duration-300 shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10"
                    >
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-shrink-0">
                          <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500" />
                            <img
                              src={freelancer.avatar}
                              alt={freelancer.name}
                              className="h-20 w-20 rounded-full object-cover relative z-10 transform group-hover:scale-105 transition-transform duration-500"
                            />
                            {freelancer.verified && (
                              <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1 z-20 ring-2 ring-white dark:ring-gray-900">
                                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex-grow space-y-3">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <Link href={`/freelancers/${freelancer.id}`}>
                                  <h3 className="text-xl font-semibold hover:text-primary transition-colors">
                                    {freelancer.name}
                                  </h3>
                                </Link>
                                {freelancer.verified && (
                                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                                    Проверен
                                  </Badge>
                                )}
                              </div>
                              <p className="text-muted-foreground">{freelancer.title}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center bg-primary/5 dark:bg-primary/10 rounded-full px-3 py-1">
                                <div className="flex items-center">
                                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                                  <span className="ml-1 font-medium">{freelancer.rating}</span>
                                </div>
                                <span className="text-sm text-muted-foreground ml-2">
                                  ({freelancer.reviews} отзывов)
                                </span>
                              </div>
                              <Badge 
                                variant="outline" 
                                className={cn(
                                  "border-primary/20",
                                  freelancer.availability === "Доступен" 
                                    ? "bg-green-500/10 text-green-500" 
                                    : "bg-orange-500/10 text-orange-500"
                                )}
                              >
                                {freelancer.availability}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1 text-primary" />
                              {freelancer.location}
                            </div>
                            {freelancer.responseTime && (
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-1 text-primary" />
                                Ответ: {freelancer.responseTime}
                              </div>
                            )}
                            {freelancer.languages && freelancer.languages.length > 0 && (
                              <div className="flex items-center">
                                <Languages className="h-4 w-4 mr-1 text-primary" />
                                {freelancer.languages.join(", ")}
                              </div>
                            )}
                          </div>
                          
                          <p className="text-muted-foreground line-clamp-2">
                            {freelancer.description}
                          </p>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            {freelancer.topSkills && freelancer.topSkills.length > 0 && (
                              <div className="space-y-2">
                                <div className="text-sm font-medium">Топ навыки</div>
                                <div className="flex flex-wrap gap-2">
                                  {freelancer.topSkills.map((skill) => (
                                    <Badge 
                                      key={skill} 
                                      variant="secondary" 
                                      className="bg-primary/5 dark:bg-primary/10 text-primary hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors duration-300"
                                    >
                                      {skill}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                            <div className="space-y-2">
                              <div className="text-sm font-medium">Технологии</div>
                              <div className="flex flex-wrap gap-2">
                                {freelancer.skills.map((skill) => (
                                  <Badge 
                                    key={skill} 
                                    variant="outline" 
                                    className="border-primary/20 text-muted-foreground hover:bg-primary/5"
                                  >
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-gray-200/10 dark:border-gray-800/10">
                            <div className="text-center">
                              <div className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
                                {freelancer.successRate}%
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                Успешных проектов
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
                                {freelancer.completedProjects}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                Завершено
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
                                {freelancer.experience}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                Опыт работы
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
                                {freelancer.hourlyRate}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                Ставка
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end mt-4 gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-gray-200/20 dark:border-gray-800/20 hover:bg-primary/5 dark:hover:bg-primary/10"
                        >
                          <Heart className="h-4 w-4 mr-2" />
                          В избранное
                        </Button>
                        <Link href={`/messages/new?user=${freelancer.id}`}>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="border-gray-200/20 dark:border-gray-800/20 hover:bg-primary/5 dark:hover:bg-primary/10"
                          >
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Связаться
                          </Button>
                        </Link>
                        <Link href={`/freelancers/${freelancer.id}`}>
                          <Button 
                            size="sm"
                            className="bg-gradient-to-r from-primary via-purple-500 to-primary hover:from-purple-600 hover:via-primary hover:to-purple-600 transition-all duration-500"
                          >
                            <User className="h-4 w-4 mr-2" />
                            Профиль
                          </Button>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
              <TabsContent value="recommended" className="space-y-4">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-12 text-center bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-xl border border-gray-200/20 dark:border-gray-800/20"
                >
                  <User className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Нет рекомендуемых фрилансеров</h3>
                  <p className="text-muted-foreground max-w-md">
                    Опубликуйте проект, чтобы получить рекомендации фрилансеров, соответствующих требованиям вашего проекта.
                  </p>
                  <Link href="/projects/create" className="mt-4">
                    <Button 
                      variant="outline"
                      className="border-gray-200/20 dark:border-gray-800/20 hover:bg-primary/5 dark:hover:bg-primary/10"
                    >
                      Опубликовать проект
                    </Button>
                  </Link>
                </motion.div>
              </TabsContent>
              <TabsContent value="saved" className="space-y-4">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-12 text-center bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-xl border border-gray-200/20 dark:border-gray-800/20"
                >
                  <User className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Нет сохраненных фрилансеров</h3>
                  <p className="text-muted-foreground max-w-md">
                    Вы еще не сохранили ни одного фрилансера. Сохраняйте профили талантливых специалистов, чтобы вернуться к ним позже.
                  </p>
                  <Link href="/freelancers" className="mt-4">
                    <Button 
                      variant="outline"
                      className="border-gray-200/20 dark:border-gray-800/20 hover:bg-primary/5 dark:hover:bg-primary/10"
                    >
                      Просмотреть всех фрилансеров
                    </Button>
                  </Link>
                </motion.div>
              </TabsContent>
            </Tabs>
            
            <div className="flex items-center justify-center space-x-2 py-4">
                <Button 
                  variant="outline" 
                  size="default" 
                  disabled
                  className="border-gray-200/20 dark:border-gray-800/20"
                >
                  <ArrowUpDown className="h-4 w-4 rotate-90" />
                  <span className="sr-only">Предыдущая страница</span>
                </Button>
              {[1, 2, 3].map((page) => (
                <Button 
                  key={page}
                  variant="outline" 
                  size="sm" 
                  className="min-w-8 border-gray-200/20 dark:border-gray-800/20 hover:bg-primary/5 dark:hover:bg-primary/10"
                >
                  {page}
                </Button>
              ))}
              <Button 
                variant="outline" 
                size="sm"
                className="border-gray-200/20 dark:border-gray-800/20 hover:bg-primary/5 dark:hover:bg-primary/10"
              >
                <ArrowUpDown className="h-4 w-4 -rotate-90" />
                <span className="sr-only">Следующая страница</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}