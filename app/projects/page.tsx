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
import { ArrowUpDown, Briefcase, Calendar, Clock, DollarSign, Filter, Search, Star, Sparkles, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SiteFooter } from "@/components/site-footer";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("all");

  // Mock data for projects
  const projects = [
    {
      id: 1,
      title: "Разработка мобильного приложения для доставки еды",
      category: "Разработка ПО",
      budget: "80000 - 120000 ₽",
      deadline: "30 дней",
      description: "Требуется разработать мобильное приложение для сервиса доставки еды с функциями заказа, отслеживания и оплаты.",
      skills: ["React Native", "Node.js", "Firebase"],
      postedAt: "2 часа назад",
      proposals: 8,
      employer: {
        name: "FoodTech Inc.",
        rating: 4.8,
        reviews: 24
      }
    },
    {
      id: 2,
      title: "Дизайн логотипа и фирменного стиля для стартапа",
      category: "Дизайн",
      budget: "25000 - 40000 ₽",
      deadline: "14 дней",
      description: "Нужен современный и запоминающийся логотип для технологического стартапа, а также базовые элементы фирменного стиля.",
      skills: ["Логотип", "Брендинг", "Adobe Illustrator"],
      postedAt: "5 часов назад",
      proposals: 12,
      employer: {
        name: "TechStart",
        rating: 4.5,
        reviews: 7
      }
    },
    {
      id: 3,
      title: "Настройка рекламной кампании в Google Ads и Facebook",
      category: "Маркетинг",
      budget: "30000 - 50000 ₽",
      deadline: "7 дней",
      description: "Требуется настроить и запустить рекламные кампании для интернет-магазина одежды в Google Ads и Facebook с целью увеличения продаж.",
      skills: ["Google Ads", "Facebook Ads", "Аналитика"],
      postedAt: "1 день назад",
      proposals: 5,
      employer: {
        name: "FashionStore",
        rating: 4.2,
        reviews: 15
      }
    },
    {
      id: 4,
      title: "Написание SEO-оптимизированных статей для блога",
      category: "Копирайтинг",
      budget: "15000 - 25000 ₽",
      deadline: "21 день",
      description: "Нужно написать 10 SEO-оптимизированных статей для блога компании, занимающейся продажей строительных материалов.",
      skills: ["SEO", "Копирайтинг", "Контент-маркетинг"],
      postedAt: "2 дня назад",
      proposals: 18,
      employer: {
        name: "BuildMaterials",
        rating: 4.7,
        reviews: 32
      }
    },
    {
      id: 5,
      title: "Разработка лендинга для образовательного курса",
      category: "Разработка ПО",
      budget: "40000 - 60000 ₽",
      deadline: "14 дней",
      description: "Требуется разработать продающий лендинг для онлайн-курса по программированию с формой заявки и интеграцией с CRM.",
      skills: ["HTML/CSS", "JavaScript", "Figma"],
      postedAt: "3 дня назад",
      proposals: 10,
      employer: {
        name: "CodeAcademy",
        rating: 4.9,
        reviews: 41
      }
    },
    {
      id: 6,
      title: "Перевод технической документации с английского на русский",
      category: "Переводы",
      budget: "20000 - 30000 ₽",
      deadline: "10 дней",
      description: "Необходимо перевести техническую документацию по программному обеспечению с английского на русский язык (около 50 страниц).",
      skills: ["Английский язык", "Технический перевод", "IT-терминология"],
      postedAt: "4 дня назад",
      proposals: 7,
      employer: {
        name: "SoftDocs",
        rating: 4.6,
        reviews: 19
      }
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
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-purple-500/10">
      <div className="container py-12 relative">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(white,transparent_70%)] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4 relative"
        >
          <div className="space-y-2">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center rounded-full border bg-gradient-to-r from-purple-500/10 to-pink-500/10 px-4 py-1 text-sm backdrop-blur-sm"
            >
              <Sparkles className="mr-2 h-4 w-4 text-purple-500" />
              Найдите свой следующий проект
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500"
            >
              Проекты
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg"
            >
              Исследуйте возможности для вашего профессионального роста
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link href="/projects/create">
              <Button className="relative group px-6 py-2 h-10 overflow-hidden">
                <span className="relative z-10 font-medium flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Опубликовать проект
                </span>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Filters Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-1 space-y-6"
          >
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 space-y-6 sticky top-24 hover:shadow-xl transition-all duration-300">
              <div className="font-medium flex items-center text-lg">
                <Filter className="mr-2 h-5 w-5 text-primary" />
                Фильтры
              </div>
              
              <div className="space-y-3">
                <Label className="text-base">Категория</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="relative group bg-white/10 dark:bg-gray-900/10 border-white/10 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    <SelectValue placeholder="Все категории" className="relative z-10" />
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
                  <SelectContent className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-white/10">
                    <SelectItem 
                      value="all" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Все категории</span>
                    </SelectItem>
                    <SelectItem 
                      value="development" 
                      className="relative group cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="relative z-10">Разработка ПО</span>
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
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-3">
                <Label className="text-base">Бюджет (₽)</Label>
                <div className="pt-4 pb-2">
                  <Slider defaultValue={[0, 100000]} min={0} max={200000} step={5000} className="[&>.slider-thumb]:bg-primary" />
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>0 ₽</span>
                  <span>200 000 ₽</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <Label className="text-base">Срок выполнения</Label>
                <div className="space-y-2">
                  {["До 1 недели", "1-2 недели", "2-4 недели", "1-3 месяца", "3+ месяцев"].map((duration) => (
                    <div key={duration} className="flex items-center space-x-3 group">
                      <Checkbox id={`duration-${duration}`} className="data-[state=checked]:bg-primary" />
                      <Label htmlFor={`duration-${duration}`} className="font-normal cursor-pointer group-hover:text-primary transition-colors">
                        {duration}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <Button className="relative group w-full overflow-hidden">
                <span className="relative z-10 font-medium">Применить фильтры</span>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-500 to-primary" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Button>
            </div>
          </motion.div>
          
          {/* Projects List */}
          <div className="md:col-span-3 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
            >
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-4 top-3.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Поиск проектов..." className="pl-11 rounded-xl h-11 bg-white/10 dark:bg-gray-900/10 border-white/10 focus:ring-2 focus:ring-primary/20 transition-all duration-300" />
              </div>
              <Select defaultValue="newest">
                <SelectTrigger className="relative group w-full sm:w-[200px] rounded-xl h-11 bg-white/10 dark:bg-gray-900/10 border-white/10 overflow-hidden">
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
                <SelectContent className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-white/10">
                  <SelectItem 
                    value="newest" 
                    className="relative group cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10">Сначала новые</span>
                  </SelectItem>
                  <SelectItem 
                    value="budget-high" 
                    className="relative group cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10">Бюджет (по убыванию)</span>
                  </SelectItem>
                  <SelectItem 
                    value="budget-low" 
                    className="relative group cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10">Бюджет (по возрастанию)</span>
                  </SelectItem>
                  <SelectItem 
                    value="proposals" 
                    className="relative group cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10">Меньше предложений</span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </motion.div>
            
            <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="w-full grid grid-cols-3 mb-6 p-1 rounded-xl bg-white/5 dark:bg-gray-900/5 backdrop-blur-xl border border-white/10">
                <TabsTrigger value="all" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-primary">Все проекты</TabsTrigger>
                <TabsTrigger value="recommended" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-primary">Рекомендуемые</TabsTrigger>
                <TabsTrigger value="saved" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-primary">Сохраненные</TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <motion.div 
                  variants={container}
                  initial="hidden"
                  animate="show"
                  className="space-y-4"
                >
                  {projects.map((project) => (
                    <motion.div
                      key={project.id}
                      variants={item}
                      className="group bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 hover:shadow-xl transition-all duration-300 hover:border-primary/50"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="rounded-lg px-3 py-1 text-sm bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20">
                              {project.category}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              {project.postedAt}
                            </span>
                          </div>
                          <Link href={`/projects/${project.id}`}>
                            <h3 className="text-xl font-semibold hover:text-primary transition-colors">
                              {project.title}
                            </h3>
                          </Link>
                          <p className="text-muted-foreground line-clamp-2">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-2 pt-2">
                            {project.skills.map((skill) => (
                              <Badge key={skill} variant="secondary" className="rounded-lg px-3 py-1 bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-row md:flex-col gap-4 md:gap-3 flex-wrap md:min-w-[180px]">
                          <div className="flex items-center text-sm bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-lg px-3 py-2 w-full">
                            <DollarSign className="h-4 w-4 mr-2 text-primary" />
                            <span>{project.budget}</span>
                          </div>
                          <div className="flex items-center text-sm bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-lg px-3 py-2 w-full">
                            <Clock className="h-4 w-4 mr-2 text-primary" />
                            <span>{project.deadline}</span>
                          </div>
                          <div className="flex items-center text-sm bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-lg px-3 py-2 w-full">
                            <Briefcase className="h-4 w-4 mr-2 text-primary" />
                            <span>{project.proposals} предложений</span>
                          </div>
                          <div className="flex items-center justify-between text-sm bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-lg px-3 py-2 w-full">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 mr-1 text-yellow-500" />
                              <span>{project.employer.rating}</span>
                            </div>
                            <span className="text-muted-foreground">
                              {project.employer.reviews} отзывов
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end mt-6">
                        <Link href={`/projects/${project.id}`}>
                          <Button className="relative group overflow-hidden">
                            <span className="relative z-10 font-medium flex items-center gap-2">
                              Подробнее
                              <ArrowUpDown className="h-4 w-4 rotate-90" />
                            </span>
                            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/10 to-purple-500/10" />
                            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          </Button>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
              <TabsContent value="recommended">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="relative w-16 h-16 mb-6">
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl" />
                    <Calendar className="h-16 w-16 text-primary relative z-10" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">Нет рекомендуемых проектов</h3>
                  <p className="text-muted-foreground max-w-md text-lg">
                    Заполните свой профиль и укажите навыки, чтобы получать рекомендации проектов.
                  </p>
                  <Link href="/profile/edit" className="mt-6">
                    <Button className="relative group overflow-hidden">
                      <span className="relative z-10 font-medium">Заполнить профиль</span>
                      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-500 to-primary" />
                      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </Button>
                  </Link>
                </motion.div>
              </TabsContent>
              <TabsContent value="saved">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="relative w-16 h-16 mb-6">
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl" />
                    <Briefcase className="h-16 w-16 text-primary relative z-10" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">Нет сохраненных проектов</h3>
                  <p className="text-muted-foreground max-w-md text-lg">
                    Сохраняйте интересные проекты, чтобы вернуться к ним позже.
                  </p>
                  <Link href="/projects" className="mt-6">
                    <Button className="relative group overflow-hidden">
                      <span className="relative z-10 font-medium">Просмотреть все проекты</span>
                      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-500 to-primary" />
                      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </Button>
                  </Link>
                </motion.div>
              </TabsContent>
            </Tabs>
            
            <div className="flex items-center justify-center space-x-2 py-8">
              <Button variant="outline" size="sm" disabled className="rounded-xl opacity-50 bg-gradient-to-r from-primary/10 to-purple-500/10">
                <ArrowUpDown className="h-4 w-4 rotate-90" />
              </Button>
              {[1, 2, 3].map((page) => (
                <Button
                  key={page}
                  variant={page === 1 ? "default" : "outline"}
                  size="sm"
                  className={`relative group rounded-xl w-11 h-11 overflow-hidden ${
                    page === 1 
                      ? 'bg-gradient-to-r from-primary via-purple-500 to-primary' 
                      : 'bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20'
                  }`}
                >
                  <span className="relative z-10">{page}</span>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </Button>
              ))}
              <Button variant="outline" size="default" className="relative group rounded-xl overflow-hidden">
                <span className="relative z-10">
                  <ArrowUpDown className="h-4 w-4 -rotate-90" />
                </span>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/10 to-purple-500/10" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}