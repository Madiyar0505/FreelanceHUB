"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { X, Plus, Clock, Coins, Briefcase, CheckCircle, FileText, Globe, Phone, Mail, Users, Check, ChevronDown, User, ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MainNav } from "@/components/main-nav";
import { SiteFooter } from "@/components/site-footer";
import { Checkbox } from "@/components/ui/checkbox";

export default function CreateProjectPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [deadline, setDeadline] = useState("");
  const [skill, setSkill] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const { toast } = useToast();

  const steps = [
    { number: 1, title: "Основная информация" },
    { number: 2, title: "Бюджет и сроки" },
    { number: 3, title: "Требуемые навыки" },
    { number: 4, title: "Контактная информация" }
  ];

  const addSkill = () => {
    if (skill && !skills.includes(skill)) {
      setSkills([...skills, skill]);
      setSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !category || !description || !budgetMin || !budgetMax || !deadline || skills.length === 0) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, заполните все обязательные поля",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Проект опубликован",
      description: "Ваш проект успешно опубликован и доступен для фрилансеров",
    });
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-purple-500/10">
      <MainNav />
      <div className="container py-12 pt-24 relative">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(white,transparent_70%)] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 mb-4">
            Опубликовать проект
          </h1>
          <p className="text-muted-foreground text-lg">
            Заполните форму ниже, чтобы опубликовать ваш проект
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step) => (
              <div key={step.number} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep >= step.number 
                    ? 'bg-primary text-white' 
                    : 'bg-white/10 text-muted-foreground'
                }`}>
                  {currentStep > step.number ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    step.number
                  )}
                </div>
                {step.number < 4 && (
                  <div className={`w-24 h-1 mx-2 ${
                    currentStep > step.number 
                      ? 'bg-primary' 
                      : 'bg-white/10'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            {steps.map((step) => (
              <span key={step.number}>{step.title}</span>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white/5 dark:bg-gray-900/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-8"
            >
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Название проекта</Label>
                    <Input 
                      id="title" 
                      placeholder="Введите название вашего проекта"
                      className="bg-white/10 dark:bg-gray-900/10 border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Описание проекта</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Опишите ваш проект подробно"
                      className="min-h-[150px] bg-white/10 dark:bg-gray-900/10 border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Категория</Label>
                    <Select>
                      <SelectTrigger className="bg-white/10 dark:bg-gray-900/10 border-white/10">
                        <SelectValue placeholder="Выберите категорию" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="development">Разработка</SelectItem>
                        <SelectItem value="design">Дизайн</SelectItem>
                        <SelectItem value="marketing">Маркетинг</SelectItem>
                        <SelectItem value="content">Контент</SelectItem>
                        <SelectItem value="other">Другое</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="budget">Бюджет</Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        id="budget" 
                        type="number" 
                        placeholder="Введите сумму"
                        className="bg-white/10 dark:bg-gray-900/10 border-white/10"
                      />
                      <Select defaultValue="fixed">
                        <SelectTrigger className="w-[120px] bg-white/10 dark:bg-gray-900/10 border-white/10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fixed">Фиксированная</SelectItem>
                          <SelectItem value="hourly">Почасовая</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeline">Сроки</Label>
                    <Select>
                      <SelectTrigger className="bg-white/10 dark:bg-gray-900/10 border-white/10">
                        <SelectValue placeholder="Выберите сроки" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="less-than-1">Менее 1 месяца</SelectItem>
                        <SelectItem value="1-3">1-3 месяца</SelectItem>
                        <SelectItem value="3-6">3-6 месяцев</SelectItem>
                        <SelectItem value="more-than-6">Более 6 месяцев</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Тип проекта</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="one-time" />
                        <Label htmlFor="one-time">Разовый проект</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="ongoing" />
                        <Label htmlFor="ongoing">Долгосрочное сотрудничество</Label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Требуемые навыки</Label>
                    <div className="flex gap-2">
                      <Input 
                        value={skill}
                        onChange={(e) => setSkill(e.target.value)}
                        placeholder="Введите навык"
                        className="bg-white/10 dark:bg-gray-900/10 border-white/10"
                      />
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={addSkill}
                        className="group"
                      >
                        <Plus className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                        Добавить
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {skills.map((s) => (
                        <Badge 
                          key={s} 
                          variant="secondary" 
                          className="rounded-lg px-3 py-1 bg-gradient-to-r from-primary/10 to-purple-500/10 hover:from-primary/20 hover:to-purple-500/20"
                        >
                          {s}
                          <button
                            onClick={() => removeSkill(s)}
                            className="ml-2 hover:text-primary transition-colors"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Уровень опыта</Label>
                    <Select>
                      <SelectTrigger className="bg-white/10 dark:bg-gray-900/10 border-white/10">
                        <SelectValue placeholder="Выберите уровень" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="entry">Начальный</SelectItem>
                        <SelectItem value="intermediate">Средний</SelectItem>
                        <SelectItem value="expert">Эксперт</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="Введите ваш email"
                      className="bg-white/10 dark:bg-gray-900/10 border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Телефон</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="Введите ваш телефон"
                      className="bg-white/10 dark:bg-gray-900/10 border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Веб-сайт (необязательно)</Label>
                    <Input 
                      id="website" 
                      type="url" 
                      placeholder="Введите URL вашего сайта"
                      className="bg-white/10 dark:bg-gray-900/10 border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Предпочтительный способ связи</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="email-contact" defaultChecked />
                        <Label htmlFor="email-contact">Email</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="phone-contact" />
                        <Label htmlFor="phone-contact">Телефон</Label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between mt-8">
                <Button 
                  variant="outline" 
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="group"
                >
                  <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                  Назад
                </Button>
                <Button 
                  onClick={nextStep}
                  className="relative group overflow-hidden"
                >
                  <span className="relative z-10 font-medium flex items-center gap-2">
                    {currentStep === 4 ? "Опубликовать" : "Далее"}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-purple-500 to-primary" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600 via-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}