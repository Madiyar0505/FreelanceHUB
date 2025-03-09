"use client";

import { motion } from "framer-motion";
import { 
  Target, 
  Users, 
  Rocket, 
  Heart, 
  Shield, 
  Clock, 
  Coins, 
  Globe,
  CheckCircle,
  ArrowRight,
  Star,
  Award,
  Briefcase,
  MessageSquare
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function AboutPage() {
  const goals = [
    {
      icon: Target,
      title: "Наша миссия",
      description: "Создать надежную платформу для соединения талантливых фрилансеров с клиентами, обеспечивая качественные услуги и долгосрочные отношения."
    },
    {
      icon: Users,
      title: "Наше видение",
      description: "Стать ведущей платформой для фрилансеров в Казахстане, предоставляя инновационные решения и создавая сообщество профессионалов."
    },
    {
      icon: Rocket,
      title: "Наши ценности",
      description: "Качество, надежность, инновации и постоянное развитие - основные принципы, на которых строится наша работа."
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Удобство использования",
      description: "Интуитивно понятный интерфейс и простая навигация делают работу с платформой максимально комфортной."
    },
    {
      icon: Shield,
      title: "Безопасность",
      description: "Гарантируем безопасность всех транзакций и защиту персональных данных пользователей."
    },
    {
      icon: Clock,
      title: "Экономия времени",
      description: "Быстрый поиск исполнителей и автоматизация процессов помогают экономить ваше время."
    },
    {
      icon: Coins,
      title: "Доступные цены",
      description: "Конкурентные цены и гибкая система оплаты делают наши услуги доступными для всех."
    }
  ];

  const stats = [
    {
      icon: Users,
      title: "Активных пользователей",
      value: "10,000+",
      description: "Фрилансеров и клиентов"
    },
    {
      icon: Briefcase,
      title: "Выполненных проектов",
      value: "5,000+",
      description: "Успешных заказов"
    },
    {
      icon: Star,
      title: "Средний рейтинг",
      value: "4.8/5",
      description: "Отзывов клиентов"
    },
    {
      icon: Globe,
      title: "Стран",
      value: "10+",
      description: "Международное присутствие"
    }
  ];

  const features = [
    {
      icon: CheckCircle,
      title: "Проверенные исполнители",
      description: "Все фрилансеры проходят тщательную проверку и верификацию."
    },
    {
      icon: Award,
      title: "Гарантия качества",
      description: "Система рейтинга и отзывов обеспечивает высокое качество услуг."
    },
    {
      icon: MessageSquare,
      title: "Поддержка 24/7",
      description: "Наша команда поддержки всегда готова помочь вам."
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
            О нашем проекте
          </h1>
          <p className="text-muted-foreground text-lg">
            Создаем будущее фриланса в Казахстане
          </p>
        </motion.div>

        {/* Goals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {goals.map((goal, index) => (
            <motion.div
              key={goal.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 group hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <goal.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-2">{goal.title}</h3>
                  <p className="text-muted-foreground">{goal.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={stat.title} className="text-center">
              <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
                <div className="flex justify-center mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="font-medium mb-1">{stat.title}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Benefits */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold text-center mb-8">Преимущества платформы</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <benefit.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-8"
        >
          <h2 className="text-2xl font-semibold text-center mb-8">Почему выбирают нас</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={feature.title} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="font-medium mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <h2 className="text-2xl font-semibold mb-4">Готовы начать работу?</h2>
          <p className="text-muted-foreground mb-6">
            Присоединяйтесь к нашей платформе и начните свой путь в мире фриланса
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