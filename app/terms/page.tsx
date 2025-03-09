"use client";

import { motion } from "framer-motion";
import { 
  FileText,
  Shield,
  UserCheck,
  CreditCard,
  Lock,
  AlertCircle,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function TermsPage() {
  const sections = [
    {
      title: "Общие положения",
      icon: FileText,
      content: [
        "Настоящие Условия использования регулируют отношения между пользователями и платформой Freelance.",
        "Используя нашу платформу, вы соглашаетесь следовать этим условиям и всем применимым законам.",
        "Мы оставляем за собой право изменять эти условия в любое время. Продолжение использования платформы после внесения изменений означает принятие новых условий."
      ]
    },
    {
      title: "Регистрация и аккаунт",
      icon: UserCheck,
      content: [
        "Для использования платформы необходимо создать аккаунт и предоставить достоверную информацию.",
        "Вы несете ответственность за безопасность своего аккаунта и все действия, совершенные под ним.",
        "Мы оставляем за собой право приостановить или удалить аккаунт при нарушении условий использования."
      ]
    },
    {
      title: "Безопасность и конфиденциальность",
      icon: Shield,
      content: [
        "Мы принимаем меры для защиты персональных данных пользователей.",
        "Ваша информация не будет передана третьим лицам без вашего согласия.",
        "Мы используем шифрование для защиты данных при передаче и хранении."
      ]
    },
    {
      title: "Платежи и комиссии",
      icon: CreditCard,
      content: [
        "Платформа взимает комиссию за успешные сделки.",
        "Все платежи обрабатываются через защищенные платежные системы.",
        "Мы не несем ответственности за проблемы с оплатой, связанные с банками или платежными системами."
      ]
    },
    {
      title: "Интеллектуальная собственность",
      icon: Lock,
      content: [
        "Все материалы на платформе защищены авторским правом.",
        "Пользователи сохраняют права на созданный ими контент.",
        "Запрещено копирование или использование материалов без разрешения."
      ]
    },
    {
      title: "Ответственность",
      icon: AlertCircle,
      content: [
        "Платформа не несет ответственности за качество услуг, предоставляемых фрилансерами.",
        "Мы не гарантируем непрерывную работу платформы без сбоев.",
        "Пользователи несут ответственность за свои действия на платформе."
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
            Условия использования
          </h1>
          <p className="text-muted-foreground text-lg">
            Пожалуйста, внимательно ознакомьтесь с условиями использования нашей платформы
          </p>
        </motion.div>

        {/* Terms Sections */}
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
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <p className="text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 p-6 bg-yellow-500/10 border border-yellow-500/20 rounded-lg"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-6 w-6 text-yellow-500 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-500 mb-2">Важное примечание</h3>
              <p className="text-muted-foreground">
                Используя нашу платформу, вы подтверждаете, что прочитали, поняли и согласны следовать всем условиям использования. Если у вас есть вопросы, пожалуйста, свяжитесь с нашей службой поддержки.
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
          <h2 className="text-2xl font-semibold mb-4">Остались вопросы?</h2>
          <p className="text-muted-foreground mb-6">
            Наша команда поддержки готова помочь вам разобраться с условиями использования
          </p>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
            Связаться с поддержкой
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
} 