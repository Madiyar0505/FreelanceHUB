"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Briefcase, Search, Shield, Star, Sparkles, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background via-background to-purple-500/5">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 md:pt-32">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-pink-500/5 rounded-3xl blur-3xl" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="container relative mx-auto px-4"
          >
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="flex flex-col justify-center space-y-6">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center rounded-full border bg-gradient-to-r from-purple-500/10 to-pink-500/10 px-4 py-1 text-sm backdrop-blur-sm">
                    <Sparkles className="mr-2 h-4 w-4 text-purple-500" />
                    Найдите лучших специалистов
                  </div>
                  <h1 className="text-5xl font-bold tracking-tight sm:text-6xl xl:text-7xl/none bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500">
                    Наймите лучших фрилансеров
                  </h1>
                  <p className="max-w-[600px] text-xl text-muted-foreground">
                    FreelanceHUB - это платформа, которая соединяет талантливых фрилансеров с интересными проектами. 
                    Начните работу прямо сейчас!
                  </p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="flex flex-col gap-4 min-[400px]:flex-row"
                >
                  <Link href="/register">
                    <Button size="lg" className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-lg px-8 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
                      Начать бесплатно
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/projects">
                    <Button size="lg" variant="outline" className="w-full text-lg px-8 border-2 bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10">
                      Смотреть проекты
                    </Button>
                  </Link>
                </motion.div>
              </div>  
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/10 rounded-3xl blur-3xl" />
                <div className="relative rounded-3xl overflow-hidden border bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-xl border-white/20 shadow-2xl">
                  <img
                    alt="Freelance Collaboration"
                    className="w-full h-auto object-cover"
                    height="600"
                    src="/images/photofreel.png"
                    width="800"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="w-full py-24 md:py-32 relative">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-pink-500/5 rounded-3xl blur-3xl" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="container relative mx-auto px-4"
          >
            <div className="flex flex-col items-center justify-center space-y-6 text-center mb-16">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="inline-flex items-center rounded-full border bg-gradient-to-r from-purple-500/10 to-pink-500/10 px-4 py-1 text-sm backdrop-blur-sm">
                  <Zap className="mr-2 h-4 w-4 text-purple-500" />
                  Наши преимущества
                </div>
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500">
                  Почему выбирают нас
                </h2>
                <p className="max-w-[800px] text-xl text-muted-foreground">
                  Мы предоставляем лучшие условия для работы фрилансеров и заказчиков
                </p>
              </motion.div>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  icon: <Search className="h-10 w-10 text-purple-500" />,
                  title: "Быстрый поиск",
                  description: "Находите подходящих исполнителей за считанные минуты благодаря умному поиску"
                },
                {
                  icon: <Shield className="h-10 w-10 text-blue-500" />,
                  title: "Безопасная сделка",
                  description: "Гарантируем безопасность оплаты и выполнения работы"
                },
                {
                  icon: <Star className="h-10 w-10 text-pink-500" />,
                  title: "Проверенные фрилансеры",
                  description: "Работайте только с проверенными специалистами с реальными отзывами"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-3xl border bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-xl border-white/20 p-8 hover:shadow-2xl transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex flex-col items-center space-y-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/10 group-hover:from-purple-500/30 group-hover:to-pink-500/20 transition-all duration-500">
                      {feature.icon}
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
                        {feature.title}
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="w-full py-24 md:py-32 relative">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-pink-500/5 rounded-3xl blur-3xl" />
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="container relative mx-auto px-4"
          >
            <div className="flex flex-col items-center justify-center space-y-6 text-center mb-16">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="inline-flex items-center rounded-full border bg-gradient-to-r from-purple-500/10 to-pink-500/10 px-4 py-1 text-sm backdrop-blur-sm">
                  <Users className="mr-2 h-4 w-4 text-purple-500" />
                  Наша статистика
                </div>
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500">
                  Наши достижения
                </h2>
                <p className="max-w-[800px] text-xl text-muted-foreground">
                  Тысячи успешно выполненных проектов и довольных клиентов
                </p>
              </motion.div>
            </div>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                { value: "10K+", label: "Фрилансеров" },
                { value: "5K+", label: "Проектов" },
                { value: "98%", label: "Довольных клиентов" },
                { value: "24/7", label: "Поддержка" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-2xl border bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-xl border-white/20 p-8 hover:shadow-xl transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">{stat.value}</div>
                    <p className="text-lg text-muted-foreground">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-24 md:py-32 relative bg-gradient-to-b from-purple-500/5 to-purple-500">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-pink-500/20 rounded-3xl blur-3xl" />
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="container relative mx-auto px-4"
          >
            <div className="flex flex-col items-center justify-center space-y-8 text-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="inline-flex items-center rounded-full border bg-white/10 px-4 py-1 text-sm text-white backdrop-blur-sm">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Присоединяйтесь к нам
                </div>
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-white">
                  Начните работу прямо сейчас
                </h2>
                <p className="max-w-[800px] text-xl text-white/80">
                  Создайте аккаунт бесплатно и начните находить лучших фрилансеров или заказы прямо сейчас
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="flex flex-col gap-4 min-[400px]:flex-row"
              >
                <Link href="/register">
                  <Button size="lg" variant="secondary" className="w-full text-lg px-8 py-6 bg-white hover:bg-white/90 text-purple-500">
                    Создать аккаунт
                  </Button>
                </Link>
                <Link href="/projects">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full text-lg px-8 py-6 border-2 border-white text-white hover:bg-white hover:text-purple-500"
                  >
                    Смотреть проекты
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
