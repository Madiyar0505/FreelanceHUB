"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Bell,
  Globe,
  Clock,
  Lock,
  Eye,
  EyeOff,
  Save,
  AlertCircle
} from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";

export default function ProfileSettingsPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    projectUpdates: true,
    marketingEmails: false,
    language: "ru",
    timezone: "Asia/Almaty",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (settings.newPassword !== settings.confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }

    try {
      // Here you would typically make an API call to update the settings
      // For now, we'll just simulate a successful update
      setSuccess(true);
      setSettings(prev => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      }));
    } catch (err) {
      setError("Произошла ошибка при обновлении настроек");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value
    }));
  };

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
            Настройки профиля
          </h1>
          <p className="text-muted-foreground text-lg">
            Управление настройками вашего аккаунта
          </p>
        </motion.div>

        {/* Settings Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-6">
            {error && (
              <div className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-500" />
                <p className="text-red-500">{error}</p>
              </div>
            )}

            {success && (
              <div className="mb-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-green-500">Настройки успешно обновлены</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Notifications */}
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Уведомления
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="font-medium">Email уведомления</label>
                      <p className="text-sm text-muted-foreground">
                        Получать уведомления о новых сообщениях и обновлениях
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      name="emailNotifications"
                      checked={settings.emailNotifications}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="font-medium">Обновления проектов</label>
                      <p className="text-sm text-muted-foreground">
                        Получать уведомления об изменениях в проектах
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      name="projectUpdates"
                      checked={settings.projectUpdates}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="font-medium">Маркетинговые email</label>
                      <p className="text-sm text-muted-foreground">
                        Получать новости и предложения от платформы
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      name="marketingEmails"
                      checked={settings.marketingEmails}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Language & Timezone */}
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Язык и часовой пояс
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Язык</label>
                    <select
                      name="language"
                      value={settings.language}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                    >
                      <option value="ru">Русский</option>
                      <option value="en">English</option>
                      <option value="kk">Қазақша</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Часовой пояс</label>
                    <select
                      name="timezone"
                      value={settings.timezone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                    >
                      <option value="Asia/Almaty">Алматы (UTC+6)</option>
                      <option value="Europe/Moscow">Москва (UTC+3)</option>
                      <option value="Europe/London">Лондон (UTC+0)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Password Change */}
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Изменение пароля
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Текущий пароль</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="currentPassword"
                        value={settings.currentPassword}
                        onChange={handleChange}
                        className="w-full pl-4 pr-10 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Новый пароль</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="newPassword"
                        value={settings.newPassword}
                        onChange={handleChange}
                        className="w-full pl-4 pr-10 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Подтвердите новый пароль</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={settings.confirmPassword}
                        onChange={handleChange}
                        className="w-full pl-4 pr-10 py-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  <Save className="h-4 w-4" />
                  Сохранить изменения
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
} 