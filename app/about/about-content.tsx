'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Users, Target, Heart, Sparkles } from 'lucide-react';

type SocialLinks = {
  linkedin: string;
  twitter: string;
  github: string;
};

type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
  social: SocialLinks;
};

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Александр Петров',
    role: 'CEO & Основатель',
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    }
  },
  {
    id: 2,
    name: 'Елена Иванова',
    role: 'Руководитель проектов',
    image: 'https://randomuser.me/api/portraits/women/1.jpg',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    }
  },
  {
    id: 3,
    name: 'Максим Сидоров',
    role: 'Технический директор',
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
    social: {
      linkedin: '#',
      twitter: '#',
      github: '#'
    }
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10
    }
  }
};

export function AboutContent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-purple-500/10">
      <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(white,transparent_70%)] pointer-events-none" />
      
      <div className="container relative py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 relative"
        >
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-sm font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
            О компании
          </span>
          <h1 className="text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-primary/70 mb-6">
            О нас
          </h1>
          <p className="text-xl text-muted-foreground/80 max-w-3xl mx-auto leading-relaxed">
            FreelanceHub - это платформа, соединяющая талантливых фрилансеров с 
            интересными проектами. Мы создаем пространство, где профессионалы могут 
            найти работу своей мечты, а компании - лучших специалистов.
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          <motion.div variants={item}>
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl border-gray-200/10 dark:border-gray-800/10 rounded-2xl p-8 shadow-2xl shadow-primary/5 hover:shadow-primary/10 transition-all duration-500">
              <div className="p-3 rounded-lg bg-gradient-to-br from-primary/10 to-purple-500/10 w-fit mb-6">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500 mb-4">
                Наша миссия
              </h2>
              <p className="text-muted-foreground/80 leading-relaxed">
                Наша миссия - создать надежную и эффективную платформу для 
                взаимодействия фрилансеров и заказчиков, способствуя развитию 
                удаленной работы и цифровой экономики.
              </p>
            </div>
          </motion.div>

          <motion.div variants={item}>
            <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl border-gray-200/10 dark:border-gray-800/10 rounded-2xl p-8 shadow-2xl shadow-primary/5 hover:shadow-primary/10 transition-all duration-500">
              <div className="p-3 rounded-lg bg-gradient-to-br from-primary/10 to-purple-500/10 w-fit mb-6">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500 mb-4">
                Наши ценности
              </h2>
              <ul className="space-y-4 text-muted-foreground/80">
                {[
                  'Профессионализм и качество',
                  'Честность и прозрачность',
                  'Инновации и развитие',
                  'Поддержка сообщества'
                ].map((value, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <span>{value}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mb-16"
        >
          <div className="p-3 rounded-lg bg-gradient-to-br from-primary/10 to-purple-500/10 w-fit mx-auto mb-6">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500 mb-12">
            Наша команда
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="group"
              >
                <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl border-gray-200/10 dark:border-gray-800/10 rounded-2xl p-6 shadow-2xl shadow-primary/5 hover:shadow-primary/10 transition-all duration-500">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full mx-auto object-cover relative z-10"
                    />
                  </div>
                  <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
                    {member.name}
                  </h3>
                  <p className="text-muted-foreground/80 mb-4">{member.role}</p>
                  <div className="flex justify-center gap-4">
                    {(Object.keys(member.social) as Array<keyof SocialLinks>).map((platform) => (
                      <a
                        key={platform}
                        href={member.social[platform]}
                        className="text-muted-foreground/60 hover:text-primary transition-colors duration-300"
                      >
                        <span className="capitalize">{platform}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="text-center relative"
        >
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl border-gray-200/10 dark:border-gray-800/10 rounded-2xl p-12 shadow-2xl shadow-primary/5">
            <div className="p-3 rounded-lg bg-gradient-to-br from-primary/10 to-purple-500/10 w-fit mx-auto mb-6">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500 mb-4">
              Присоединяйтесь к нам!
            </h2>
            <p className="text-muted-foreground/80 mb-8 max-w-2xl mx-auto">
              Станьте частью растущего сообщества профессионалов и найдите проекты своей мечты
            </p>
            <button className="group bg-gradient-to-r from-primary via-purple-500 to-primary hover:from-purple-600 hover:via-primary hover:to-purple-600 text-primary-foreground px-8 py-3 rounded-lg transition-all duration-500 shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center gap-2 mx-auto">
              <span>Начать сейчас</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
} 
