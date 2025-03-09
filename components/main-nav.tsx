"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import LoginForm from "./auth/LoginForm";
import RegisterForm from "./auth/RegisterForm";

interface User {
  name: string;
  email: string;
}

export function MainNav() {
  const [user, setUser] = useState<User | null>(null);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const checkUser = () => {
      const userData = localStorage.getItem("user");
      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch (error) {
          console.error("Error parsing user data:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    checkUser();
    window.addEventListener("storage", checkUser);
    window.addEventListener("auth-change", checkUser);

    return () => {
      window.removeEventListener("storage", checkUser);
      window.removeEventListener("auth-change", checkUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("auth-change"));
  };

  return (
    <nav className={`w-full fixed top-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-lg" : "bg-white"
    }`}>
      <div className="container mx-auto px-4 h-20">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-200"></div>
                <Image 
                  src="/Freel.svg" 
                  alt="FreelanceHUB Logo" 
                  width={45} 
                  height={45}
                  className="relative rounded-full bg-white p-1 shadow-md"
                />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FreelanceHUB
              </span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-1">
              <Link 
                href="/" 
                className="nav-link group px-4 py-2 text-gray-700 rounded-full hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300"
              >
                <span className="relative">
                  Главная
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                </span>
              </Link>
              <Link 
                href="/about" 
                className="nav-link group px-4 py-2 text-gray-700 rounded-full hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300"
              >
                <span className="relative">
                  О нас
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                </span>
              </Link>
              <Link 
                href="/freelancers" 
                className="nav-link group px-4 py-2 text-gray-700 rounded-full hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300"
              >
                <span className="relative">
                  Фриланс
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                </span>
              </Link>
              <Link 
                href="/projects" 
                className="nav-link group px-4 py-2 text-gray-700 rounded-full hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300"
              >
                <span className="relative">
                  Проекты
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                </span>
              </Link>
              <Link 
                href="/bot" 
                className="nav-link group px-4 py-2 text-gray-700 rounded-full hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300"
              >
                <span className="relative inline-flex items-center">
                  Бот
                  <span className="ml-1 relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                </span>
              </Link>
              {user && (
                <>
                  <Link 
                    href="/dashboard" 
                    className="nav-link group px-4 py-2 text-gray-700 rounded-full hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300"
                  >
                    <span className="relative">
                      Личный кабинет
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="group px-6 py-2.5 relative overflow-hidden rounded-full transition-all duration-300"
                  >
                    <span className="relative z-10 text-gray-700 group-hover:text-white transition-colors duration-300">
                      Выйти
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-x-0 group-hover:scale-x-100 origin-left"></div>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {!user ? (
              <>
                <button
                  onClick={() => setShowLoginForm(true)}
                  className="px-6 py-2.5 text-gray-700 hover:text-blue-600 rounded-full hover:bg-blue-50 border border-transparent hover:border-blue-200 transition-all duration-200"
                >
                  Войти
                </button>
                <button
                  onClick={() => setShowRegisterForm(true)}
                  className="px-6 py-2.5 text-white rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Регистрация
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 font-medium">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="px-6 py-2.5 text-red-600 hover:text-white hover:bg-red-600 rounded-full border border-red-200 hover:border-transparent transition-all duration-200"
                >
                  Выйти
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showLoginForm && (
        <LoginForm onClose={() => setShowLoginForm(false)} />
      )}
      
      {showRegisterForm && (
        <RegisterForm onClose={() => setShowRegisterForm(false)} />
      )}
    </nav>
  );
}
