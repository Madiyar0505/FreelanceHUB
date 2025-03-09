"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ChevronDown, 
  HelpCircle,
  Shield,
  CreditCard,
  Clock,
  Users,
  MessageSquare,
  FileText,
  CheckCircle
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqCategories = [
    {
      title: "Общие вопросы",
      icon: HelpCircle,
      questions: [
        {
          question: "Что такое Freelance платформа?",
          answer: "Наша платформа - это место, где талантливые фрилансеры и клиенты могут найти друг друга. Мы предоставляем удобные инструменты для размещения проектов, поиска исполнителей и безопасной оплаты услуг."
        },
        {
          question: "Как начать работу на платформе?",
          answer: "Для начала работы необходимо зарегистрироваться, заполнить профиль и указать свои навыки. После этого вы сможете откликаться на проекты или создавать свои собственные."
        },
        {
          question: "Какие услуги можно заказать?",
          answer: "На платформе представлены различные категории услуг: разработка сайтов и приложений, дизайн, маркетинг, копирайтинг, переводы и многое другое."
        }
      ]
    },
    {
      title: "Безопасность и оплата",
      icon: Shield,
      questions: [
        {
          question: "Как обеспечивается безопасность сделок?",
          answer: "Мы используем систему безопасных платежей, где средства клиента удерживаются на платформе до успешного завершения проекта. Это защищает обе стороны от возможных рисков."
        },
        {
          question: "Какие способы оплаты доступны?",
          answer: "Мы поддерживаем различные способы оплаты: банковские карты, электронные кошельки, банковские переводы. Все платежи проходят через защищенные каналы."
        },
        {
          question: "Как работает система рейтинга?",
          answer: "После завершения проекта обе стороны могут оставить отзыв и оценку. Это помогает поддерживать высокое качество услуг на платформе."
        }
      ]
    },
    {
      title: "Для фрилансеров",
      icon: Users,
      questions: [
        {
          question: "Как получить заказ?",
          answer: "Вы можете просматривать доступные проекты, откликаться на них и общаться с клиентами. Важно иметь качественное портфолио и хорошие отзывы."
        },
        {
          question: "Как происходит оплата?",
          answer: "После успешного завершения проекта и подтверждения клиента, средства автоматически переводятся на ваш счет. Вывод средств доступен через различные платежные системы."
        },
        {
          question: "Как повысить рейтинг?",
          answer: "Старайтесь качественно выполнять заказы, соблюдать сроки и активно общаться с клиентами. Положительные отзывы помогут повысить ваш рейтинг."
        }
      ]
    },
    {
      title: "Для клиентов",
      icon: MessageSquare,
      questions: [
        {
          question: "Как найти подходящего исполнителя?",
          answer: "Используйте фильтры по навыкам, рейтингу и стоимости. Изучите портфолио и отзывы исполнителей. Вы можете общаться с несколькими кандидатами перед выбором."
        },
        {
          question: "Как создать проект?",
          answer: "Нажмите кнопку 'Создать проект', заполните описание, укажите бюджет и сроки. После публикации исполнители смогут откликаться на ваш проект."
        },
        {
          question: "Что делать при конфликте?",
          answer: "Наша служба поддержки всегда готова помочь разрешить спорные ситуации. Мы внимательно рассматриваем все жалобы и принимаем справедливые решения."
        }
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
            Часто задаваемые вопросы
          </h1>
          <p className="text-muted-foreground text-lg">
            Находите ответы на популярные вопросы о нашей платформе
          </p>
        </motion.div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {faqCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">{category.title}</h2>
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
            </motion.div>
          ))}
        </div>

        {/* Contact Support */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <h2 className="text-2xl font-semibold mb-4">Не нашли ответ на свой вопрос?</h2>
          <p className="text-muted-foreground mb-6">
            Наша служба поддержки всегда готова помочь вам
          </p>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
            Связаться с поддержкой
            <MessageSquare className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
} 