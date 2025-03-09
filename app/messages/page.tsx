'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: string;
}

export default function MessagesPage() {
  const [messages] = useState<Message[]>([
    {
      id: '1',
      text: 'Привет! Как дела?',
      sender: 'Анна',
      timestamp: '10:30'
    },
    {
      id: '2',
      text: 'Все отлично, спасибо! Как твои дела?',
      sender: 'Вы',
      timestamp: '10:31'
    },
    // Добавьте больше сообщений при необходимости
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Сообщения</h1>
          <p className="text-gray-600">Ваши недавние разговоры</p>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">
          <div className="space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${
                  message.sender === 'Вы' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 ${
                    message.sender === 'Вы'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{message.sender}</span>
                    <span className="text-sm opacity-70">{message.timestamp}</span>
                  </div>
                  <p>{message.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 border-t pt-4">
            <form className="flex gap-2">
              <input
                type="text"
                placeholder="Введите сообщение..."
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200"
              >
                Отправить
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}