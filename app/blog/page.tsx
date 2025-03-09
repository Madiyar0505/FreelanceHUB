"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import Image from "next/image";
import { 
  Search, 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  Heart, 
  MessageCircle, 
  Bookmark, 
  ChevronDown,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  ArrowRight,
  Filter,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("latest");

  // Mock data for blog posts
  const blogPosts = [
    {
      id: 1,
      title: "Как начать карьеру в IT: руководство для начинающих",
      category: "Карьера",
      author: {
        name: "Александр Петров",
        avatar: "/avatars/1.jpg",
        bio: "Senior Developer в TechCorp, 10+ лет опыта в разработке"
      },
      excerpt: "Подробное руководство по началу карьеры в IT-индустрии: от выбора направления до первого трудоустройства.",
      image: "/blog/career.jpg",
      date: "15 марта 2024",
      readTime: "8 мин",
      likes: 234,
      comments: 45,
      tags: ["Карьера", "IT", "Обучение", "Разработка"]
    },
    {
      id: 2,
      title: "Топ-10 технологий 2024 года",
      category: "Технологии",
      author: {
        name: "Мария Иванова",
        avatar: "/avatars/2.jpg",
        bio: "Tech Lead в InnovationLab, эксперт по новым технологиям"
      },
      excerpt: "Обзор самых перспективных технологий, которые будут определять развитие IT-индустрии в 2024 году.",
      image: "/blog/tech.jpg",
      date: "12 марта 2024",
      readTime: "10 мин",
      likes: 189,
      comments: 32,
      tags: ["Технологии", "Инновации", "Тренды", "IT"]
    },
    {
      id: 3,
      title: "Эффективное управление проектами в удаленном режиме",
      category: "Управление",
      author: {
        name: "Дмитрий Сидоров",
        avatar: "/avatars/3.jpg",
        bio: "Project Manager в RemoteTeam, специалист по удаленной работе"
      },
      excerpt: "Практические советы по организации эффективной работы команды в удаленном формате.",
      image: "/blog/remote.jpg",
      date: "10 марта 2024",
      readTime: "7 мин",
      likes: 156,
      comments: 28,
      tags: ["Управление", "Удаленная работа", "Команда", "Проекты"]
    },
    {
      id: 4,
      title: "Искусственный интеллект в бизнесе: практические кейсы",
      category: "AI",
      author: {
        name: "Елена Козлова",
        avatar: "/avatars/4.jpg",
        bio: "AI Solutions Architect в DataTech, эксперт по внедрению ИИ"
      },
      excerpt: "Реальные примеры успешного внедрения искусственного интеллекта в бизнес-процессы.",
      image: "/blog/ai.jpg",
      date: "8 марта 2024",
      readTime: "12 мин",
      likes: 278,
      comments: 67,
      tags: ["AI", "Бизнес", "Инновации", "Технологии"]
    }
  ];

  const categories = [
    { id: "all", name: "Все категории" },
    { id: "career", name: "Карьера" },
    { id: "tech", name: "Технологии" },
    { id: "management", name: "Управление" },
    { id: "ai", name: "AI" },
    { id: "business", name: "Бизнес" },
    { id: "education", name: "Обучение" }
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
      <MainNav />
      <div className="container py-12 pt-24 relative">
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
              <Calendar className="mr-2 h-4 w-4 text-purple-500" />
              Блог о технологиях и карьере
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500"
            >
              Блог
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg"
            >
              Статьи, обзоры и полезные материалы для развития в IT
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-4"
          >
            <Button variant="outline" className="relative group">
              <Mail className="mr-2 h-4 w-4" />
              <span>Подписаться</span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/10 to-purple-500/10" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500" />
            </Button>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-1 space-y-6"
          >
            {/* Search */}
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
              <div className="relative">
                <Search className="absolute left-4 top-3.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Поиск по блогу..." className="pl-11 rounded-xl h-11 bg-white/10 dark:bg-gray-900/10 border-white/10 focus:ring-2 focus:ring-primary/20 transition-all duration-300" />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
              <div className="font-medium flex items-center text-lg mb-4">
                <Filter className="mr-2 h-5 w-5 text-primary" />
                Категории
              </div>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center space-x-3 group">
                    <Checkbox 
                      id={`category-${category.id}`} 
                      checked={selectedCategory === category.id}
                      onCheckedChange={() => setSelectedCategory(category.id)}
                      className="data-[state=checked]:bg-primary" 
                    />
                    <Label 
                      htmlFor={`category-${category.id}`} 
                      className="font-normal cursor-pointer group-hover:text-primary transition-colors"
                    >
                      {category.name}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
              <div className="font-medium text-lg mb-4">Популярные статьи</div>
              <div className="space-y-4">
                {blogPosts.slice(0, 3).map((post) => (
                  <Link key={post.id} href={`/blog/${post.id}`} className="group block">
                    <div className="flex items-start gap-4">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
              <div className="font-medium text-lg mb-4">Подписка на новости</div>
              <p className="text-sm text-muted-foreground mb-4">
                Получайте уведомления о новых статьях и обновлениях
              </p>
              <div className="space-y-3">
                <Input placeholder="Ваш email" className="rounded-xl h-11 bg-white/10 dark:bg-gray-900/10 border-white/10" />
                <Button className="relative group w-full overflow-hidden">
                  <span className="relative z-10 font-medium">Подписаться</span>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-500 to-primary" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="md:col-span-3 space-y-6">
            {/* Tabs */}
            <Tabs defaultValue="latest" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="w-full grid grid-cols-3 mb-6 p-1 rounded-xl bg-white/5 dark:bg-gray-900/5 backdrop-blur-xl border border-white/10">
                <TabsTrigger value="latest" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-primary">Новые</TabsTrigger>
                <TabsTrigger value="popular" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-primary">Популярные</TabsTrigger>
                <TabsTrigger value="featured" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-primary">Избранные</TabsTrigger>
              </TabsList>

              {/* Blog Posts */}
              <TabsContent value="latest">
                <motion.div 
                  variants={container}
                  initial="hidden"
                  animate="show"
                  className="space-y-6"
                >
                  {blogPosts.map((post) => (
                    <motion.article
                      key={post.id}
                      variants={item}
                      className="group bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-primary/50"
                    >
                      <div className="relative h-64 md:h-80">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <Badge variant="outline" className="rounded-lg px-3 py-1 text-sm bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20">
                            {post.category}
                          </Badge>
                          <h2 className="text-2xl font-semibold mt-3 text-white group-hover:text-primary transition-colors">
                            {post.title}
                          </h2>
                          <div className="flex items-center gap-4 mt-4 text-sm text-white/80">
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              <span>{post.author.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              <span>{post.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{post.readTime} чтения</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <p className="text-muted-foreground mb-4">
                          {post.excerpt}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {post.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="rounded-lg px-3 py-1 bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm" className="group/btn">
                              <Heart className="h-4 w-4 mr-2 group-hover/btn:text-red-500 transition-colors" />
                              <span>{post.likes}</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="group/btn">
                              <MessageCircle className="h-4 w-4 mr-2 group-hover/btn:text-primary transition-colors" />
                              <span>{post.comments}</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="group/btn">
                              <Bookmark className="h-4 w-4 mr-2 group-hover/btn:text-yellow-500 transition-colors" />
                            </Button>
                          </div>
                          <Link href={`/blog/${post.id}`}>
                            <Button className="relative group overflow-hidden">
                              <span className="relative z-10 font-medium flex items-center gap-2">
                                Читать далее
                                <ArrowRight className="h-4 w-4" />
                              </span>
                              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/10 to-purple-500/10" />
                              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              </TabsContent>

              <TabsContent value="popular">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="relative w-16 h-16 mb-6">
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl" />
                    <Heart className="h-16 w-16 text-primary relative z-10" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">Популярные статьи</h3>
                  <p className="text-muted-foreground max-w-md text-lg">
                    Здесь будут отображаться самые популярные статьи по количеству просмотров и лайков.
                  </p>
                </motion.div>
              </TabsContent>

              <TabsContent value="featured">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="relative w-16 h-16 mb-6">
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl" />
                    <Bookmark className="h-16 w-16 text-primary relative z-10" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">Избранные статьи</h3>
                  <p className="text-muted-foreground max-w-md text-lg">
                    Здесь будут отображаться избранные статьи, отмеченные редакцией.
                  </p>
                </motion.div>
              </TabsContent>
            </Tabs>

            {/* Pagination */}
            <div className="flex items-center justify-center space-x-2 py-8">
              <Button variant="outline" size="sm" disabled className="rounded-xl opacity-50 bg-gradient-to-r from-primary/10 to-purple-500/10">
                <ChevronLeft className="h-4 w-4" />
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
                  <ChevronRight className="h-4 w-4" />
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