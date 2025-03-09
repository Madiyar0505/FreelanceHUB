"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/site-footer";
import { motion } from "framer-motion";
import { User2, Mail, Phone, LogOut } from "lucide-react";

interface User {
  name: string;
  email: string;
  phone: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Получаем данные пользователя из localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    // Перенаправляем на главную страницу
    router.push("/");
  };

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background via-background to-purple-500/5">
      <main className="flex-1">
        <section className="relative overflow-hidden pt-20 md:pt-32 pb-16">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-pink-500/5 rounded-3xl blur-3xl" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="container relative mx-auto px-4"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-xl border-white/20 shadow-2xl p-8"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative space-y-8">
                  <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500">
                      Личный кабинет
                    </h1>
                    <Button 
                      onClick={handleLogout}
                      variant="ghost"
                      className="flex items-center space-x-2 text-red-500 hover:text-red-600 hover:bg-red-50 transition-all duration-300"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>Выйти</span>
                    </Button>
                  </div>

                  <div className="space-y-6">
                    <h2 className="text-xl font-semibold text-gray-800">Информация о пользователе</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="group relative overflow-hidden rounded-2xl border bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-xl border-white/20 p-6 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="flex-shrink-0">
                            <User2 className="h-6 w-6 text-purple-500" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Имя</p>
                            <p className="font-medium text-gray-900">{user.name}</p>
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="group relative overflow-hidden rounded-2xl border bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-xl border-white/20 p-6 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="flex-shrink-0">
                            <Mail className="h-6 w-6 text-blue-500" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="font-medium text-gray-900">{user.email}</p>
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="group relative overflow-hidden rounded-2xl border bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-xl border-white/20 p-6 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="flex-shrink-0">
                            <Phone className="h-6 w-6 text-pink-500" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Телефон</p>
                            <p className="font-medium text-gray-900">{user.phone}</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
} 