"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import Image from "next/image";
import { 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  Heart, 
  MessageCircle, 
  Bookmark, 
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  ArrowLeft,
  ThumbsUp,
  ThumbsDown,
  Reply,
  MoreHorizontal
} from "lucide-react";
import { motion } from "framer-motion";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

// Add this function before the BlogPostPage component
export async function generateStaticParams() {
  // Mock data for static generation
  const posts = [
    { id: "1", title: "Как начать карьеру в IT: руководство для начинающих" },
    { id: "2", title: "Топ-10 технологий 2024 года" },
    { id: "3", title: "Эффективное управление проектами в удаленном режиме" },
    { id: "4", title: "Искусственный интеллект в бизнесе: практические кейсы" }
  ];

  return posts.map((post) => ({
    id: post.id,
  }));
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock data for blog post
  const post = {
    id: 1,
    title: "Как начать карьеру в IT: руководство для начинающих",
    category: "Карьера",
    author: {
      name: "Александр Петров",
      avatar: "/avatars/1.jpg",
      bio: "Senior Developer в TechCorp, 10+ лет опыта в разработке",
      social: {
        twitter: "https://twitter.com/alexpetrov",
        linkedin: "https://linkedin.com/in/alexpetrov",
        github: "https://github.com/alexpetrov"
      }
    },
    content: `
      <p>Начало карьеры в IT может показаться сложным и запутанным процессом. В этой статье мы разберем основные шаги, которые помогут вам успешно стартовать в индустрии.</p>

      <h2>1. Выбор направления</h2>
      <p>IT-индустрия предлагает множество направлений для развития:</p>
      <ul>
        <li>Frontend-разработка</li>
        <li>Backend-разработка</li>
        <li>Мобильная разработка</li>
        <li>DevOps</li>
        <li>UI/UX дизайн</li>
        <li>Тестирование</li>
      </ul>

      <h2>2. Обучение</h2>
      <p>После выбора направления важно правильно организовать процесс обучения:</p>
      <ul>
        <li>Изучите основы программирования</li>
        <li>Выберите подходящие онлайн-курсы</li>
        <li>Практикуйтесь на реальных проектах</li>
        <li>Участвуйте в open-source проектах</li>
      </ul>

      <h2>3. Создание портфолио</h2>
      <p>Хорошее портфолио - ключ к успешному трудоустройству. Включите в него:</p>
      <ul>
        <li>Личные проекты</li>
        <li>Учебные работы</li>
        <li>Контрибьюшены в open-source</li>
        <li>Технические статьи</li>
      </ul>

      <h2>4. Поиск работы</h2>
      <p>Когда у вас есть базовые навыки и портфолио, можно начинать поиск работы:</p>
      <ul>
        <li>Создайте профиль на профессиональных платформах</li>
        <li>Посещайте IT-конференции и митапы</li>
        <li>Участвуйте в хакатонах</li>
        <li>Ищите стажировки и junior-позиции</li>
      </ul>

      <h2>5. Развитие навыков</h2>
      <p>После получения первой работы важно продолжать развиваться:</p>
      <ul>
        <li>Изучайте новые технологии</li>
        <li>Следите за трендами индустрии</li>
        <li>Участвуйте в профессиональных сообществах</li>
        <li>Пишите технические статьи</li>
      </ul>
    `,
    image: "/blog/career.jpg",
    date: "15 марта 2024",
    readTime: "8 мин",
    likes: 234,
    comments: [
      {
        id: 1,
        author: {
          name: "Мария Иванова",
          avatar: "/avatars/2.jpg",
          role: "Frontend Developer"
        },
        content: "Отличная статья! Особенно полезны практические советы по созданию портфолио.",
        date: "2 часа назад",
        likes: 12,
        replies: [
          {
            id: 2,
            author: {
              name: "Александр Петров",
              avatar: "/avatars/1.jpg",
              role: "Автор"
            },
            content: "Спасибо за отзыв! Рад, что статья оказалась полезной.",
            date: "1 час назад",
            likes: 3
          }
        ]
      },
      {
        id: 3,
        author: {
          name: "Дмитрий Сидоров",
          avatar: "/avatars/3.jpg",
          role: "Backend Developer"
        },
        content: "Хотелось бы больше информации о выборе первого языка программирования.",
        date: "5 часов назад",
        likes: 8,
        replies: []
      }
    ],
    tags: ["Карьера", "IT", "Обучение", "Разработка"]
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Здесь будет логика отправки комментария
    setTimeout(() => {
      setIsSubmitting(false);
      setComment("");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-purple-500/10">
      <MainNav />
      <div className="container py-12 pt-24 relative">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(white,transparent_70%)] pointer-events-none" />
        
        {/* Back Button */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link href="/blog">
            <Button variant="ghost" className="group">
              <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Назад к блогу
            </Button>
          </Link>
        </motion.div>

        {/* Article Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative mb-12"
        >
          <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden mb-8">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <Badge variant="outline" className="rounded-lg px-3 py-1 text-sm bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20">
                {post.category}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mt-4 text-white">
                {post.title}
              </h1>
              <div className="flex items-center gap-6 mt-6 text-white/80">
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  <span>{post.author.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>{post.readTime} чтения</span>
                </div>
              </div>
            </div>
          </div>

          {/* Author Info */}
          <div className="flex items-center gap-4 mb-8">
            <Avatar className="h-16 w-16">
              <AvatarImage src={post.author.avatar} alt={post.author.name} />
              <AvatarFallback>{post.author.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{post.author.name}</h3>
              <p className="text-sm text-muted-foreground">{post.author.bio}</p>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="rounded-lg px-3 py-1 bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Social Share */}
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" className="group">
              <Share2 className="h-4 w-4 mr-2" />
              Поделиться
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="group">
                <Facebook className="h-4 w-4 group-hover:text-blue-500 transition-colors" />
              </Button>
              <Button variant="ghost" size="sm" className="group">
                <Twitter className="h-4 w-4 group-hover:text-blue-400 transition-colors" />
              </Button>
              <Button variant="ghost" size="sm" className="group">
                <Linkedin className="h-4 w-4 group-hover:text-blue-600 transition-colors" />
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Article Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="prose prose-lg dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Article Actions */}
            <div className="flex items-center justify-between py-8 border-t border-white/10">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="group">
                  <Heart className="h-4 w-4 mr-2 group-hover:text-red-500 transition-colors" />
                  <span>{post.likes}</span>
                </Button>
                <Button variant="ghost" size="sm" className="group">
                  <Bookmark className="h-4 w-4 mr-2 group-hover:text-yellow-500 transition-colors" />
                  Сохранить
                </Button>
              </div>
              <Button variant="ghost" size="sm" className="group">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>

            {/* Comments Section */}
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold">Комментарии ({post.comments.length})</h2>
              
              {/* Comment Form */}
              <form onSubmit={handleSubmitComment} className="space-y-4">
                <Textarea
                  placeholder="Напишите комментарий..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="min-h-[100px] bg-white/10 dark:bg-gray-900/10 border-white/10"
                />
                <div className="flex justify-end">
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Отправка..." : "Отправить"}
                  </Button>
                </div>
              </form>

              {/* Comments List */}
              <div className="space-y-6">
                {post.comments.map((comment) => (
                  <div key={comment.id} className="space-y-4">
                    <div className="flex items-start gap-4">
                      <Avatar>
                        <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
                        <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium">{comment.author.name}</h3>
                            <p className="text-sm text-muted-foreground">{comment.author.role}</p>
                          </div>
                          <span className="text-sm text-muted-foreground">{comment.date}</span>
                        </div>
                        <p className="mt-2">{comment.content}</p>
                        <div className="flex items-center gap-4 mt-4">
                          <Button variant="ghost" size="sm" className="group">
                            <ThumbsUp className="h-4 w-4 mr-2 group-hover:text-green-500 transition-colors" />
                            <span>{comment.likes}</span>
                          </Button>
                          <Button variant="ghost" size="sm" className="group">
                            <ThumbsDown className="h-4 w-4 mr-2 group-hover:text-red-500 transition-colors" />
                          </Button>
                          <Button variant="ghost" size="sm" className="group">
                            <Reply className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                            Ответить
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Replies */}
                    {comment.replies.length > 0 && (
                      <div className="ml-12 space-y-4">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="flex items-start gap-4">
                            <Avatar>
                              <AvatarImage src={reply.author.avatar} alt={reply.author.name} />
                              <AvatarFallback>{reply.author.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h3 className="font-medium">{reply.author.name}</h3>
                                  <p className="text-sm text-muted-foreground">{reply.author.role}</p>
                                </div>
                                <span className="text-sm text-muted-foreground">{reply.date}</span>
                              </div>
                              <p className="mt-2">{reply.content}</p>
                              <div className="flex items-center gap-4 mt-4">
                                <Button variant="ghost" size="sm" className="group">
                                  <ThumbsUp className="h-4 w-4 mr-2 group-hover:text-green-500 transition-colors" />
                                  <span>{reply.likes}</span>
                                </Button>
                                <Button variant="ghost" size="sm" className="group">
                                  <ThumbsDown className="h-4 w-4 mr-2 group-hover:text-red-500 transition-colors" />
                                </Button>
                                <Button variant="ghost" size="sm" className="group">
                                  <Reply className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                                  Ответить
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Author Social */}
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
              <h3 className="font-medium text-lg mb-4">Социальные сети автора</h3>
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="group">
                  <Twitter className="h-4 w-4 group-hover:text-blue-400 transition-colors" />
                </Button>
                <Button variant="ghost" size="sm" className="group">
                  <Linkedin className="h-4 w-4 group-hover:text-blue-600 transition-colors" />
                </Button>
                <Button variant="ghost" size="sm" className="group">
                  <Mail className="h-4 w-4 group-hover:text-primary transition-colors" />
                </Button>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
              <h3 className="font-medium text-lg mb-4">Подписка на новости</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Получайте уведомления о новых статьях и обновлениях
              </p>
              <div className="space-y-3">
                <Input placeholder="Ваш email" className="rounded-xl h-11 bg-white/10 dark:bg-gray-900/10 border-white/10" />
                <Button className="relative group w-full overflow-hidden">
                  <span className="relative z-10 font-medium">Подписаться</span>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-500 to-primary" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Button>
              </div>
            </div>

            {/* Related Posts */}
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
              <h3 className="font-medium text-lg mb-4">Похожие статьи</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Link key={i} href={`/blog/${i}`} className="group block">
                    <div className="flex items-start gap-4">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden">
                        <Image
                          src={`/blog/post-${i}.jpg`}
                          alt="Post thumbnail"
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium group-hover:text-primary transition-colors line-clamp-2">
                          Похожая статья {i}
                        </h4>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>15 марта 2024</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
} 