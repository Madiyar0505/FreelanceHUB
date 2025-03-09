"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="icon"
          className="relative h-10 w-10 rounded-xl border border-purple-500/20 bg-gradient-to-br from-white/50 to-white/30 dark:from-gray-900/50 dark:to-gray-900/30 backdrop-blur-xl hover:border-purple-500/40 hover:bg-gradient-to-br hover:from-purple-500/10 hover:to-pink-500/10 dark:hover:from-purple-500/20 dark:hover:to-pink-500/20 transition-all duration-300"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <Sun className="h-[1.2rem] w-[1.2rem] transition-all text-purple-500 dark:text-purple-400" />
            <Moon className="absolute top-0 left-0 h-[1.2rem] w-[1.2rem] transition-all text-purple-500 dark:text-purple-400" 
              style={{
                transform: theme === 'dark' ? 'scale(1) rotate(0deg)' : 'scale(0) rotate(90deg)',
                opacity: theme === 'dark' ? 1 : 0
              }}
            />
          </motion.div>
          <span className="sr-only">Переключить тему</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end"
        className="bg-gradient-to-br from-white/50 to-white/30 dark:from-gray-900/50 dark:to-gray-900/30 backdrop-blur-xl border-purple-500/20"
      >
        <DropdownMenuItem 
          onClick={() => setTheme("light")}
          className="hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 dark:hover:from-purple-500/20 dark:hover:to-pink-500/20 focus:bg-gradient-to-r focus:from-purple-500/10 focus:to-pink-500/10 cursor-pointer dark:focus:from-purple-500/20 dark:focus:to-pink-500/20 dark:text-gray-100"
        >
          <Sun className="h-4 w-4 mr-2 text-purple-500 dark:text-purple-400" />
          Светлая
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setTheme("dark")}
          className="hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 dark:hover:from-purple-500/20 dark:hover:to-pink-500/20 focus:bg-gradient-to-r focus:from-purple-500/10 focus:to-pink-500/10 cursor-pointer dark:focus:from-purple-500/20 dark:focus:to-pink-500/20 dark:text-gray-100"
        >
          <Moon className="h-4 w-4 mr-2 text-purple-500 dark:text-purple-400" />
          Тёмная
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setTheme("system")}
          className="hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 dark:hover:from-purple-500/20 dark:hover:to-pink-500/20 focus:bg-gradient-to-r focus:from-purple-500/10 focus:to-pink-500/10 cursor-pointer dark:focus:from-purple-500/20 dark:focus:to-pink-500/20 dark:text-gray-100"
        >
          <motion.div
            className="h-4 w-4 mr-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-400 dark:to-pink-400"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          Системная
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}