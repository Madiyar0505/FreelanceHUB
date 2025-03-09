"use client";

import { motion } from "framer-motion";
import { 
  Star,
  ArrowRight,
  Briefcase,
  DollarSign,
  Clock,
  Users,
  MessageSquare,
  ThumbsUp,
  Award,
  TrendingUp
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function SuccessStoriesPage() {
  const stories = [
    {
      title: "От студента до успешного фрилансера",
      author: "Александр Петров",
      role: "Full-stack разработчик",
      image: "/avatars/alex.jpg",
      stats: [
        { icon: Briefcase, label: "Выполнено проектов", value: "50+" },
        { icon: DollarSign, label: "Заработано", value: "$100,000+" },
        { icon: Clock, label: "На платформе", value: "2 года" }
      ],
      story: "Начал как студент, искавший подработку. Теперь у меня своя команда разработчиков и постоянные клиенты. Платформа помогла мне найти первых заказчиков и развить навыки.",
      rating: 5,
      tags: ["Разработка", "Веб-приложения", "Мобильные приложения"]
    },
    {
      title: "Как я построил карьеру дизайнера",
      author: "Мария Иванова",
      role: "UI/UX дизайнер",
      image: "/avatars/maria.jpg",
      stats: [
        { icon: Briefcase, label: "Выполнено проектов", value: "30+" },
        { icon: DollarSign, label: "Заработано", value: "$75,000+" },
        { icon: Clock, label: "На платформе", value: "1.5 года" }
      ],
      story: "Благодаря платформе я смогла найти первых клиентов и создать портфолио. Теперь я работаю с крупными компаниями и помогаю другим дизайнерам развиваться.",
      rating: 5,
      tags: ["Дизайн", "UI/UX", "Брендинг"]
    },
    {
      title: "От офиса к свободе фриланса",
      author: "Дмитрий Смирнов",
      role: "Маркетолог",
      image: "/avatars/dmitry.jpg",
      stats: [
        { icon: Briefcase, label: "Выполнено проектов", value: "40+" },
        { icon: DollarSign, label: "Заработано", value: "$90,000+" },
        { icon: Clock, label: "На платформе", value: "3 года" }
      ],
      story: "Ушел из офиса, чтобы начать карьеру фрилансера. Платформа помогла мне найти первых клиентов и построить репутацию. Теперь я могу работать из любой точки мира.",
      rating: 5,
      tags: ["Маркетинг", "SMM", "Контент"]
    }
  ];

  const testimonials = [
    {
      quote: "Платформа помогла мне найти талантливых исполнителей для моего проекта. Качество работы превзошло все ожидания!",
      author: "Елена Козлова",
      role: "CEO, TechStart",
      image: "/avatars/elena.jpg"
    },
    {
      quote: "Благодаря этой платформе я смог масштабировать свой бизнес и найти надежных партнеров для долгосрочного сотрудничества.",
      author: "Андрей Морозов",
      role: "Основатель, Digital Agency",
      image: "/avatars/andrey.jpg"
    },
    {
      quote: "Отличная платформа для фрилансеров! Здесь есть все необходимые инструменты для успешной работы и развития.",
      author: "Ольга Соколова",
      role: "Фрилансер-дизайнер",
      image: "/avatars/olga.jpg"
    }
  ];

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
            Истории успеха
          </h1>
          <p className="text-muted-foreground text-lg">
            Вдохновляющие истории от наших пользователей
          </p>
        </motion.div>

        {/* Success Stories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stories.map((story, index) => (
            <motion.div
              key={story.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{story.title}</h2>
                  <p className="text-muted-foreground">{story.author}</p>
                  <p className="text-sm text-primary">{story.role}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {story.stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="flex justify-center mb-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <stat.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div className="text-lg font-semibold">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              <p className="text-muted-foreground mb-4">{story.story}</p>

              <div className="flex items-center gap-2 mb-4">
                {[...Array(story.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {story.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold text-center mb-8">Отзывы клиентов</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.author}
                className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground">{testimonial.quote}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">10,000+</div>
            <div className="text-muted-foreground">Активных пользователей</div>
          </div>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">5,000+</div>
            <div className="text-muted-foreground">Выполненных проектов</div>
          </div>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <ThumbsUp className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">98%</div>
            <div className="text-muted-foreground">Довольных клиентов</div>
          </div>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">$2M+</div>
            <div className="text-muted-foreground">Заработано фрилансерами</div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <h2 className="text-2xl font-semibold mb-4">Готовы начать свой путь к успеху?</h2>
          <p className="text-muted-foreground mb-6">
            Присоединяйтесь к нашей платформе и станьте частью успешного сообщества
          </p>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
            Начать сейчас
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
} 