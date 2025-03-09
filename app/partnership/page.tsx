"use client";

import { motion } from "framer-motion";
import { 
  Users,
  DollarSign,
  Star,
  Shield,
  Target,
  ArrowRight,
  Award,
  Briefcase,
  MessageSquare,
  TrendingUp,
  Heart,
  Globe
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function PartnershipPage() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Увеличенная комиссия",
      description: "Получайте более высокий процент от каждой успешной сделки"
    },
    {
      icon: Star,
      title: "Приоритетная поддержка",
      description: "Доступ к VIP-поддержке и персональному менеджеру"
    },
    {
      icon: Shield,
      title: "Защита интересов",
      description: "Приоритетное рассмотрение спорных ситуаций"
    },
    {
      icon: Target,
      title: "Эксклюзивные проекты",
      description: "Доступ к специальным проектам и вакансиям"
    },
    {
      icon: Award,
      title: "Бейджи и статусы",
      description: "Специальные бейджи и статусы для вашего профиля"
    },
    {
      icon: Briefcase,
      title: "Бизнес-инструменты",
      description: "Доступ к расширенным инструментам для бизнеса"
    }
  ];

  const levels = [
    {
      name: "Бронзовый партнер",
      requirements: [
        "Минимум 10 успешных проектов",
        "Рейтинг 4.8+",
        "Активность на платформе"
      ],
      benefits: [
        "Комиссия 15%",
        "Базовый доступ к инструментам",
        "Стандартная поддержка"
      ]
    },
    {
      name: "Серебряный партнер",
      requirements: [
        "Минимум 25 успешных проектов",
        "Рейтинг 4.9+",
        "Регулярная активность"
      ],
      benefits: [
        "Комиссия 12%",
        "Расширенный доступ к инструментам",
        "Приоритетная поддержка",
        "Специальные бейджи"
      ]
    },
    {
      name: "Золотой партнер",
      requirements: [
        "Минимум 50 успешных проектов",
        "Рейтинг 4.95+",
        "Высокая активность"
      ],
      benefits: [
        "Комиссия 10%",
        "Полный доступ к инструментам",
        "VIP-поддержка",
        "Эксклюзивные бейджи",
        "Приоритетные проекты"
      ]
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
            Программа партнерства
          </h1>
          <p className="text-muted-foreground text-lg">
            Развивайтесь вместе с нами и получайте эксклюзивные преимущества
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16"
        >
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">1,000+</div>
            <div className="text-muted-foreground">Активных партнеров</div>
          </div>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">$5M+</div>
            <div className="text-muted-foreground">Заработано партнерами</div>
          </div>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Globe className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">10+</div>
            <div className="text-muted-foreground">Стран присутствия</div>
          </div>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Heart className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">98%</div>
            <div className="text-muted-foreground">Довольных партнеров</div>
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold text-center mb-8">Преимущества партнерства</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{benefit.title}</h3>
                </div>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Partnership Levels */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold text-center mb-8">Уровни партнерства</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {levels.map((level, index) => (
              <div
                key={level.name}
                className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
              >
                <h3 className="text-xl font-semibold mb-4">{level.name}</h3>
                
                <div className="mb-6">
                  <h4 className="font-medium mb-2">Требования:</h4>
                  <ul className="space-y-2">
                    {level.requirements.map((req, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <Star className="h-4 w-4 text-primary" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Преимущества:</h4>
                  <ul className="space-y-2">
                    {level.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <Award className="h-4 w-4 text-primary" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <h2 className="text-2xl font-semibold mb-4">Готовы стать партнером?</h2>
          <p className="text-muted-foreground mb-6">
            Присоединяйтесь к нашей программе партнерства и получайте эксклюзивные преимущества
          </p>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
            Подать заявку
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
} 