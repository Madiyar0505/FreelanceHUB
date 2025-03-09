"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export function SiteFooter() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Здесь будет логика подписки на новости
  };

  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Колонка 1: Логотип и описание */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image 
                src="/Freel.svg" 
                alt="FreelanceHUB Logo" 
                width={32} 
                height={32}
                className="rounded-full"
              />
              <span className="text-xl font-bold text-[#4F46E5]">
                FreelanceHUB
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              Ваша надежная платформа для поиска фрилансеров и проектов. Мы соединяем таланты с возможностями.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-[#4F46E5] transition-colors">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-[#4F46E5] transition-colors">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-[#4F46E5] transition-colors">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-[#4F46E5] transition-colors">
                <Linkedin size={20} />
              </Link>
            </div>
          </div>

          {/* Колонка 2: Быстрые ссылки */}
          <div>
            <h3 className="font-medium mb-4">Быстрые ссылки</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-[#4F46E5] transition-colors">
                  О нас
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-600 hover:text-[#4F46E5] transition-colors">
                  Проекты
                </Link>
              </li>
              <li>
                <Link href="/freelancers" className="text-gray-600 hover:text-[#4F46E5] transition-colors">
                  Фрилансеры
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-600 hover:text-[#4F46E5] transition-colors">
                  Блог
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-600 hover:text-[#4F46E5] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Колонка 3: Контакты */}
          <div>
            <h3 className="font-medium mb-4">Контакты</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-600">+7 (777) 777-77-77</li>
              <li className="text-gray-600">info@freelancehub.kz</li>
              <li className="text-gray-600">Алматы, Казахстан</li>
            </ul>
          </div>

          {/* Колонка 4: Подписка на новости */}
          <div>
            <h3 className="font-medium mb-4">Подписка на новости</h3>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Ваш email"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-[#4F46E5] text-sm"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 bg-[#4F46E5] text-white rounded-lg hover:bg-[#4338CA] transition-colors"
                >
                  →
                </button>
              </div>
              <p className="text-xs text-gray-500">
                Подпишитесь на наши новости и получайте уведомления о новых проектах
              </p>
            </form>
          </div>
        </div>

        {/* Нижняя секция */}
        <div className="border-t mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              © 2024 FreelanceHUB. Все права защищены.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-sm text-gray-600 hover:text-[#4F46E5] transition-colors">
                Политика конфиденциальности
              </Link>
              <Link href="/terms" className="text-sm text-gray-600 hover:text-[#4F46E5] transition-colors">
                Условия использования
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}