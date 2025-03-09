"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";
import Link from "next/link";
import { 
  Star, 
  Clock, 
  MapPin, 
  Globe, 
  Mail, 
  Phone, 
  Briefcase, 
  Award,
  CheckCircle,
  MessageSquare,
  Send,
  Share2,
  Bookmark,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Calendar,
  DollarSign,
  Users,
  Code,
  Palette,
  BarChart,
  Camera,
  PenTool,
  Mic,
  Globe2,
  FileText,
  Settings,
  Heart
} from "lucide-react";
import { motion } from "framer-motion";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export async function generateStaticParams() {
  // Mock data for static generation
  const freelancers = [
    { id: "1", name: "Александр Петров" },
    { id: "2", name: "Мария Иванова" },
    { id: "3", name: "Дмитрий Сидоров" }
  ];

  return freelancers.map((freelancer) => ({
    id: freelancer.id,
  }));
}

export default function FreelancerProfilePage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("portfolio");

  // Mock data for freelancer profile
  const freelancer = {
    id: 1,
    name: "Александр Петров",
    avatar: "/avatars/1.jpg",
    title: "Senior Frontend Developer",
    rating: 4.9,
    reviews: 128,
    completedProjects: 156,
    memberSince: "2020",
    location: "Москва, Россия",
    hourlyRate: 35,
    availability: "Полная занятость",
    languages: ["Русский", "Английский"],
    skills: [
      "React", "TypeScript", "Next.js", "Node.js", "GraphQL",
      "Redux", "Tailwind CSS", "Webpack", "Git", "Docker"
    ],
    bio: "Опытный фронтенд-разработчик с более чем 5-летним стажем. Специализируюсь на создании высокопроизводительных веб-приложений с использованием современных технологий. Имею опыт работы с крупными проектами и командами.",
    portfolio: [
      {
        id: 1,
        title: "E-commerce Platform",
        description: "Разработка современной платформы электронной коммерции с использованием Next.js и GraphQL",
        image: "/portfolio/ecommerce.jpg",
        tags: ["Next.js", "GraphQL", "Tailwind CSS"]
      },
      {
        id: 2,
        title: "CRM System",
        description: "Создание системы управления клиентами с богатым пользовательским интерфейсом",
        image: "/portfolio/crm.jpg",
        tags: ["React", "TypeScript", "Material UI"]
      }
    ],
    reviewList: [
      {
        id: 1,
        client: {
          name: "Иван Смирнов",
          avatar: "/avatars/client1.jpg",
          company: "TechCorp"
        },
        rating: 5,
        comment: "Отличный специалист! Работа была выполнена в срок и с высоким качеством. Рекомендую!",
        date: "2 месяца назад"
      },
      {
        id: 2,
        client: {
          name: "Анна Козлова",
          avatar: "/avatars/client2.jpg",
          company: "StartupX"
        },
        rating: 4.5,
        comment: "Профессионал своего дела. Хорошо коммуницирует и понимает требования.",
        date: "1 месяц назад"
      }
    ],
    education: [
      {
        degree: "Бакалавр компьютерных наук",
        school: "Московский технический университет",
        year: "2015-2019"
      }
    ],
    certifications: [
      {
        name: "AWS Certified Developer",
        issuer: "Amazon Web Services",
        year: "2022"
      },
      {
        name: "React Certified Developer",
        issuer: "Meta",
        year: "2021"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-purple-500/10">
      <MainNav />
      <div className="container py-12 pt-24 relative">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(white,transparent_70%)] pointer-events-none" />
        
        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex items-start gap-6">
              <Avatar className="h-32 w-32">
                <AvatarImage src={freelancer.avatar} alt={freelancer.name} />
                <AvatarFallback>{freelancer.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-4 mb-2">
                  <h1 className="text-3xl font-bold">{freelancer.name}</h1>
                  <Badge variant="outline" className="rounded-lg px-3 py-1 text-sm bg-gradient-to-r from-primary/10 to-purple-500/10">
                    {freelancer.title}
                  </Badge>
                </div>
                <div className="flex items-center gap-6 text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{freelancer.rating}</span>
                    <span>({freelancer.reviews} отзывов)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    <span>{freelancer.completedProjects} проектов</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" className="group">
                    <MessageSquare className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                    Написать
                  </Button>
                  <Button variant="outline" size="sm" className="group">
                    <Share2 className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                    Поделиться
                  </Button>
                  <Button variant="outline" size="sm" className="group">
                    <Bookmark className="h-4 w-4 mr-2 group-hover:text-yellow-500 transition-colors" />
                    Сохранить
                  </Button>
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-end justify-between">
              <div className="text-right">
                <div className="text-2xl font-bold mb-1">${freelancer.hourlyRate}/час</div>
                <div className="text-muted-foreground">{freelancer.availability}</div>
              </div>
              <Button className="relative group overflow-hidden">
                <span className="relative z-10 font-medium">Нанять</span>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-500 to-primary" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h2 className="text-xl font-semibold mb-4">Обо мне</h2>
              <p className="text-muted-foreground">{freelancer.bio}</p>
            </motion.div>

            {/* Skills */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h2 className="text-xl font-semibold mb-4">Навыки</h2>
              <div className="flex flex-wrap gap-2">
                {freelancer.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="rounded-lg px-3 py-1 bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20">
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>

            {/* Portfolio */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h2 className="text-xl font-semibold mb-4">Портфолио</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {freelancer.portfolio.map((project) => (
                  <div key={project.id} className="group relative rounded-lg overflow-hidden">
                    <div className="relative h-48">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-white font-medium">{project.title}</h3>
                        <p className="text-white/80 text-sm mt-1">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {project.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="rounded-lg px-2 py-0.5 text-xs bg-white/20">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Reviews */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h2 className="text-xl font-semibold mb-4">Отзывы</h2>
              <div className="space-y-6">
                {freelancer.reviewList.map((review) => (
                  <div key={review.id} className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={review.client.avatar} alt={review.client.name} />
                      <AvatarFallback>{review.client.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">{review.client.name}</h3>
                          <p className="text-sm text-muted-foreground">{review.client.company}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{review.rating}</span>
                        </div>
                      </div>
                      <p className="mt-2">{review.comment}</p>
                      <div className="flex items-center gap-4 mt-4">
                        <Button variant="ghost" size="sm" className="group">
                          <ThumbsUp className="h-4 w-4 mr-2 group-hover:text-green-500 transition-colors" />
                          Полезно
                        </Button>
                        <Button variant="ghost" size="sm" className="group">
                          <ThumbsDown className="h-4 w-4 mr-2 group-hover:text-red-500 transition-colors" />
                          Не полезно
                        </Button>
                        <Button variant="ghost" size="sm" className="group">
                          <MessageCircle className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                          Ответить
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h3 className="font-medium text-lg mb-4">Контактная информация</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{freelancer.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <span>Часовой пояс: UTC+3</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>В сети 2 часа назад</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>alex@example.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>+7 (999) 123-45-67</span>
                </div>
              </div>
            </motion.div>

            {/* Education */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h3 className="font-medium text-lg mb-4">Образование</h3>
              <div className="space-y-4">
                {freelancer.education.map((edu, index) => (
                  <div key={index}>
                    <h4 className="font-medium">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground">{edu.school}</p>
                    <p className="text-sm text-muted-foreground">{edu.year}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h3 className="font-medium text-lg mb-4">Сертификаты</h3>
              <div className="space-y-4">
                {freelancer.certifications.map((cert, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-medium">{cert.name}</h4>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      <p className="text-sm text-muted-foreground">{cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6"
            >
              <h3 className="font-medium text-lg mb-4">Языки</h3>
              <div className="space-y-2">
                {freelancer.languages.map((lang) => (
                  <div key={lang} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>{lang}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
} 