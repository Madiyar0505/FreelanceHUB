"use client";

import { motion } from "framer-motion";
import { 
  Shield,
  Database,
  Lock,
  Share2,
  Cookie,
  Eye,
  Trash2,
  ArrowRight
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function PrivacyPage() {
  const sections = [
    {
      title: "Сбор информации",
      icon: Database,
      content: [
        "Мы собираем информацию, которую вы предоставляете при регистрации и использовании платформы.",
        "Это включает персональные данные, контактную информацию и данные о ваших проектах.",
        "Мы также собираем технические данные о вашем устройстве и использовании платформы."
      ]
    },
    {
      title: "Использование данных",
      icon: Eye,
      content: [
        "Собранные данные используются для предоставления и улучшения наших услуг.",
        "Мы используем информацию для связи с вами, обработки платежей и обеспечения безопасности.",
        "Данные могут использоваться для анализа и оптимизации работы платформы."
      ]
    },
    {
      title: "Защита данных",
      icon: Lock,
      content: [
        "Мы применяем современные методы шифрования для защиты ваших данных.",
        "Регулярно проводим обновления систем безопасности.",
        "Ограничиваем доступ к персональным данным только необходимым сотрудникам."
      ]
    },
    {
      title: "Передача данных",
      icon: Share2,
      content: [
        "Ваши данные могут передаваться только с вашего согласия.",
        "Мы сотрудничаем с надежными партнерами для обработки платежей и аналитики.",
        "Не продаем и не передаем ваши данные третьим лицам для маркетинговых целей."
      ]
    },
    {
      title: "Файлы cookie",
      icon: Cookie,
      content: [
        "Мы используем файлы cookie для улучшения работы платформы.",
        "Вы можете контролировать использование cookie через настройки браузера.",
        "Некоторые функции могут быть недоступны при отключении cookie."
      ]
    },
    {
      title: "Удаление данных",
      icon: Trash2,
      content: [
        "Вы можете запросить удаление ваших данных в любой момент.",
        "Процесс удаления может занять до 30 дней.",
        "Некоторые данные могут сохраняться для выполнения юридических обязательств."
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
            Политика конфиденциальности
          </h1>
          <p className="text-muted-foreground text-lg">
            Как мы защищаем и обрабатываем ваши персональные данные
          </p>
        </motion.div>

        {/* Privacy Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <section.icon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">{section.title}</h2>
              </div>
              <div className="space-y-3">
                {section.content.map((text, i) => (
                  <p key={i} className="text-muted-foreground">{text}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Security Notice */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 p-6 bg-green-500/10 border border-green-500/20 rounded-lg"
        >
          <div className="flex items-start gap-3">
            <Shield className="h-6 w-6 text-green-500 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-500 mb-2">Безопасность данных</h3>
              <p className="text-muted-foreground">
                Мы прилагаем все усилия для обеспечения безопасности ваших данных. Наша платформа соответствует международным стандартам защиты информации и регулярно проходит аудит безопасности.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center mt-12"
        >
          <h2 className="text-2xl font-semibold mb-4">Вопросы о конфиденциальности?</h2>
          <p className="text-muted-foreground mb-6">
            Наша команда готова ответить на любые вопросы о защите ваших данных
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