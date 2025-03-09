"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle,
  XCircle,
  ArrowRight,
  Star,
  Zap,
  Crown,
  Shield,
  Users,
  Briefcase,
  MessageSquare,
  CreditCard
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: "Базовый",
      icon: Star,
      price: isAnnual ? "0" : "0",
      description: "Идеально для начинающих фрилансеров",
      features: [
        "Доступ к базовым проектам",
        "Стандартный профиль",
        "Базовая поддержка",
        "До 5 активных проектов",
        "Стандартная комиссия"
      ],
      limitations: [
        "Нет приоритетной поддержки",
        "Нет расширенной аналитики",
        "Нет специальных бейджей"
      ],
      cta: "Начать бесплатно",
      popular: false
    },
    {
      name: "Про",
      icon: Zap,
      price: isAnnual ? "29" : "39",
      description: "Для активных фрилансеров",
      features: [
        "Приоритетный доступ к проектам",
        "Расширенный профиль",
        "Приоритетная поддержка",
        "До 15 активных проектов",
        "Сниженная комиссия",
        "Расширенная аналитика",
        "Специальные бейджи"
      ],
      limitations: [],
      cta: "Выбрать план",
      popular: true
    },
    {
      name: "Бизнес",
      icon: Crown,
      price: isAnnual ? "99" : "129",
      description: "Для профессиональных команд",
      features: [
        "Максимальный доступ к проектам",
        "Премиум профиль",
        "VIP поддержка 24/7",
        "Неограниченное количество проектов",
        "Минимальная комиссия",
        "Расширенная аналитика",
        "Эксклюзивные бейджи",
        "Приоритетная верификация",
        "Доступ к бета-функциям"
      ],
      limitations: [],
      cta: "Выбрать план",
      popular: false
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
            Тарифные планы
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Выберите подходящий план для вашего бизнеса
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isAnnual ? "text-primary" : "text-muted-foreground"}`}>
              Ежемесячно
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary/20 transition-colors hover:bg-primary/30"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-primary transition-transform ${
                  isAnnual ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-sm ${isAnnual ? "text-primary" : "text-muted-foreground"}`}>
              Годовой
              {isAnnual && (
                <span className="ml-2 text-xs bg-green-500/20 text-green-500 px-2 py-0.5 rounded-full">
                  -20%
                </span>
              )}
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border ${
                plan.popular
                  ? "border-primary shadow-lg shadow-primary/20"
                  : "border-white/10"
              } p-6`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm">
                  Популярный выбор
                </div>
              )}
              
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <plan.icon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">{plan.name}</h2>
              </div>
              
              <div className="mb-6">
                <div className="text-3xl font-bold mb-2">
                  ${plan.price}
                  <span className="text-sm text-muted-foreground">/месяц</span>
                </div>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-6">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
                {plan.limitations.map((limitation, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-500" />
                    <span className="text-sm text-muted-foreground">{limitation}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                  plan.popular
                    ? "bg-primary text-white hover:bg-primary/90"
                    : "bg-white/5 hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Features Comparison */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-semibold text-center mb-8">Сравнение функций</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-4">
              <div className="h-8" /> {/* Spacer for alignment */}
              <div className="font-medium">Функция</div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Безопасность</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Управление командой</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                <span>Проекты</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                <span>Поддержка</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <span>Платежи</span>
              </div>
            </div>
            
            {plans.map((plan) => (
              <div key={plan.name} className="text-center">
                <div className="font-medium mb-4">{plan.name}</div>
                <div className="space-y-4">
                  <div className="h-8" />
                  <div className="text-sm text-muted-foreground">Включено</div>
                  <CheckCircle className="h-5 w-5 mx-auto text-green-500" />
                  <CheckCircle className="h-5 w-5 mx-auto text-green-500" />
                  <CheckCircle className="h-5 w-5 mx-auto text-green-500" />
                  <CheckCircle className="h-5 w-5 mx-auto text-green-500" />
                  <CheckCircle className="h-5 w-5 mx-auto text-green-500" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <h2 className="text-2xl font-semibold mb-4">Остались вопросы?</h2>
          <p className="text-muted-foreground mb-6">
            Наша команда поддержки готова помочь вам выбрать подходящий план
          </p>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
            Связаться с нами
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
} 