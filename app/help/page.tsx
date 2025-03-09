"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Search,
  ChevronDown,
  MessageSquare,
  BookOpen,
  Video,
  Mail,
  Phone,
  Clock,
  MapPin,
  ArrowRight,
  HelpCircle,
  Shield,
  CreditCard,
  UserCheck,
  FileText
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = [
    {
      title: "Общие вопросы",
      icon: HelpCircle,
      questions: [
        {
          question: "Как начать работу на платформе?",
          answer: "Для начала работы необходимо зарегистрироваться, заполнить профиль и указать свои навыки. После этого вы сможете откликаться на проекты или создавать свои собственные."
        },
        {
          question: "Как найти подходящий проект?",
          answer: "Используйте поиск и фильтры для нахождения проектов по вашим навыкам и интересам. Изучите требования и описание проекта перед откликом."
        },
        {
          question: "Как общаться с клиентами?",
          answer: "На платформе есть встроенная система сообщений для общения с клиентами. Все переписки сохраняются и доступны в вашем профиле."
        }
      ]
    },
    {
      title: "Безопасность и оплата",
      icon: Shield,
      questions: [
        {
          question: "Как обеспечивается безопасность сделок?",
          answer: "Мы используем систему безопасных платежей, где средства клиента удерживаются на платформе до успешного завершения проекта."
        },
        {
          question: "Какие способы оплаты доступны?",
          answer: "Мы поддерживаем различные способы оплаты: банковские карты, электронные кошельки, банковские переводы."
        },
        {
          question: "Как работает система рейтинга?",
          answer: "После завершения проекта обе стороны могут оставить отзыв и оценку. Это помогает поддерживать высокое качество услуг."
        }
      ]
    },
    {
      title: "Профиль и портфолио",
      icon: UserCheck,
      questions: [
        {
          question: "Как создать привлекательный профиль?",
          answer: "Заполните все разделы профиля, добавьте качественное фото, опишите свои навыки и опыт. Важно иметь хорошее портфолио с примерами работ."
        },
        {
          question: "Как повысить рейтинг?",
          answer: "Старайтесь качественно выполнять заказы, соблюдать сроки и активно общаться с клиентами. Положительные отзывы помогут повысить рейтинг."
        },
        {
          question: "Как верифицировать аккаунт?",
          answer: "Для верификации необходимо предоставить документы, подтверждающие вашу личность. После проверки вы получите специальный бейдж."
        }
      ]
    }
  ];

  const guides = [
    {
      title: "Начало работы",
      icon: BookOpen,
      description: "Пошаговое руководство по регистрации и настройке профиля",
      link: "#"
    },
    {
      title: "Создание проекта",
      icon: FileText,
      description: "Как правильно создать и описать проект для привлечения исполнителей",
      link: "#"
    },
    {
      title: "Безопасность",
      icon: Shield,
      description: "Рекомендации по безопасной работе на платформе",
      link: "#"
    },
    {
      title: "Видеоуроки",
      icon: Video,
      description: "Полезные видео по использованию платформы",
      link: "#"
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
            Помощь и поддержка
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Найдите ответы на ваши вопросы или свяжитесь с нами
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Поиск по вопросам..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16"
        >
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h3 className="font-medium mb-2">Чат поддержки</h3>
            <p className="text-sm text-muted-foreground">Онлайн помощь 24/7</p>
          </div>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h3 className="font-medium mb-2">Email</h3>
            <p className="text-sm text-muted-foreground">support@freelance.com</p>
          </div>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Phone className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h3 className="font-medium mb-2">Телефон</h3>
            <p className="text-sm text-muted-foreground">+7 (777) 123-45-67</p>
          </div>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h3 className="font-medium mb-2">Время работы</h3>
            <p className="text-sm text-muted-foreground">24/7</p>
          </div>
        </motion.div>

        {/* Guides */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold text-center mb-8">Полезные руководства</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guides.map((guide, index) => (
              <div
                key={guide.title}
                className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <guide.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-medium">{guide.title}</h3>
                </div>
                <p className="text-muted-foreground mb-4">{guide.description}</p>
                <a
                  href={guide.link}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                >
                  Подробнее
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold text-center mb-8">Часто задаваемые вопросы</h2>
          <div className="space-y-8">
            {categories.map((category, categoryIndex) => (
              <div key={category.title}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.questions.map((item, index) => (
                    <div
                      key={index}
                      className="border border-white/10 rounded-lg overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                      >
                        <span className="font-medium text-left">{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            openIndex === index ? "transform rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openIndex === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="p-4 bg-white/5"
                        >
                          <p className="text-muted-foreground">{item.answer}</p>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-2xl font-semibold text-center mb-8">Свяжитесь с нами</h2>
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Ваше имя</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Тема</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Сообщение</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                />
              </div>
              <button className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
                Отправить сообщение
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
} 