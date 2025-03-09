"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Globe, 
  MessageSquare,
  Send,
  Building2,
  Users,
  Shield,
  Heart
} from "lucide-react";
import { motion } from "framer-motion";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !subject || !message) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните все поля",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Сообщение отправлено",
      description: "Мы свяжемся с вами в ближайшее время",
    });
    
    // Очистка формы
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "contact@freelance.ru",
      description: "Напишите нам на email"
    },
    {
      icon: Phone,
      title: "Телефон",
      value: "+7 (707) 815-31-67",
      description: "Позвоните нам"
    },
    {
      icon: MapPin,
      title: "Адрес",
      value: "Казахстан, Алматы",
      description: "Приезжайте к нам в офис"
    },
    {
      icon: Clock,
      title: "Режим работы",
      value: "Пн-Пт: 9:00 - 18:00",
      description: "Время работы офиса"
    }
  ];

  const features = [
    {
      icon: Building2,
      title: "Офис в центре",
      description: "Удобное расположение в центре города"
    },
    {
      icon: Users,
      title: "Команда экспертов",
      description: "Профессиональная команда специалистов"
    },
    {
      icon: Shield,
      title: "Безопасность",
      description: "Гарантия безопасности ваших данных"
    },
    {
      icon: Heart,
      title: "Поддержка",
      description: "24/7 поддержка клиентов"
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
            Свяжитесь с нами
          </h1>
          <p className="text-muted-foreground text-lg">
            Мы всегда готовы помочь вам с любыми вопросами
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6 group hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">{info.title}</h3>
                      <p className="text-lg font-semibold mb-1">{info.value}</p>
                      <p className="text-sm text-muted-foreground">{info.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Features */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h2 className="text-xl font-semibold mb-4">Почему мы?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={feature.title} className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Map */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h2 className="text-xl font-semibold mb-4">Наше местоположение</h2>
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2907.6509999999997!2d76.8894!3d43.2220!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38890b2d8c5a7c1d%3A0x5f8d99e5a4dfa1c1!2z0JDQu9C80LDRgtGL!5e0!3m2!1sru!2skz!4v1709999999999!5m2!1sru!2skz"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-8"
          >
            <h2 className="text-xl font-semibold mb-6">Отправьте нам сообщение</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Ваше имя</Label>
                <Input 
                  id="name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Введите ваше имя"
                  className="bg-white/10 dark:bg-gray-900/10 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Введите ваш email"
                  className="bg-white/10 dark:bg-gray-900/10 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Тема</Label>
                <Input 
                  id="subject" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Введите тему сообщения"
                  className="bg-white/10 dark:bg-gray-900/10 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Сообщение</Label>
                <Textarea 
                  id="message" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Введите ваше сообщение"
                  className="min-h-[150px] bg-white/10 dark:bg-gray-900/10 border-white/10"
                />
              </div>
              <Button 
                type="submit"
                className="w-full relative group overflow-hidden"
              >
                <span className="relative z-10 font-medium flex items-center justify-center gap-2">
                  <Send className="h-4 w-4" />
                  Отправить сообщение
                </span>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-500 to-primary" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
} 