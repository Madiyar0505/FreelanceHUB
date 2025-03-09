-- Use the database
USE freelancehub;

-- Insert sample languages
INSERT INTO languages (name, code) VALUES
('Русский', 'ru'),
('English', 'en'),
('Deutsch', 'de'),
('Français', 'fr'),
('Español', 'es');

-- Insert sample skills and categories
INSERT INTO skills (name, category) VALUES
-- Development
('JavaScript', 'Development'),
('Python', 'Development'),
('React', 'Development'),
('Node.js', 'Development'),
('TypeScript', 'Development'),
('PHP', 'Development'),
-- Design
('UI Design', 'Design'),
('UX Design', 'Design'),
('Graphic Design', 'Design'),
('Figma', 'Design'),
('Adobe Photoshop', 'Design'),
-- Marketing
('SEO', 'Marketing'),
('Content Marketing', 'Marketing'),
('Social Media Marketing', 'Marketing'),
-- Writing
('Copywriting', 'Writing'),
('Technical Writing', 'Writing'),
('Content Writing', 'Writing');

-- Insert sample users
INSERT INTO users (email, password_hash, role) VALUES
-- Freelancers
('alex@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPCYHEZ', 'freelancer'),
('maria@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPCYHEZ', 'freelancer'),
('ivan@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPCYHEZ', 'freelancer'),
-- Clients
('client1@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPCYHEZ', 'client'),
('client2@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPCYHEZ', 'client'),
-- Admin
('admin@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPCYHEZ', 'admin');

-- Insert user profiles
INSERT INTO user_profiles (user_id, first_name, last_name, location, bio, is_verified) VALUES
(1, 'Алексей', 'Петров', 'Москва, Россия', 'Full-stack разработчик с опытом создания веб-приложений', true),
(2, 'Мария', 'Иванова', 'Санкт-Петербург, Россия', 'UI/UX дизайнер, специализируюсь на создании пользовательских интерфейсов', true),
(3, 'Иван', 'Сидоров', 'Екатеринбург, Россия', 'SEO специалист с опытом продвижения сайтов', false),
(4, 'Анна', 'Клиентова', 'Москва, Россия', 'Владелец IT-компании', true),
(5, 'Петр', 'Заказчиков', 'Казань, Россия', 'Предприниматель', true),
(6, 'Админ', 'Админов', 'Москва, Россия', 'Администратор платформы', true);

-- Insert freelancer profiles
INSERT INTO freelancer_profiles (user_id, title, hourly_rate, experience_years, response_time, success_rate, completed_projects, rating, reviews_count, availability_status) VALUES
(1, 'Full-Stack Developer', 2000.00, 5, '1-2 часа', 98.5, 68, 4.9, 47, 'available'),
(2, 'UI/UX Designer', 1800.00, 4, '< 1 час', 97.0, 45, 4.8, 32, 'busy'),
(3, 'SEO Specialist', 1500.00, 7, '2-3 часа', 95.0, 52, 4.7, 28, 'available');

-- Insert freelancer skills
INSERT INTO freelancer_skills (freelancer_id, skill_id, is_top_skill) VALUES
-- Алексей (Full-stack)
(1, 1, true),  -- JavaScript
(1, 3, true),  -- React
(1, 4, true),  -- Node.js
(1, 5, false), -- TypeScript
-- Мария (Designer)
(2, 7, true),  -- UI Design
(2, 8, true),  -- UX Design
(2, 10, true), -- Figma
(2, 11, false),-- Photoshop
-- Иван (SEO)
(3, 12, true), -- SEO
(3, 13, true), -- Content Marketing
(3, 14, true); -- Social Media Marketing

-- Insert freelancer languages
INSERT INTO freelancer_languages (freelancer_id, language_id, proficiency_level) VALUES
(1, 1, 'native'),  -- Русский
(1, 2, 'fluent'),  -- English
(2, 1, 'native'),  -- Русский
(2, 2, 'fluent'),  -- English
(2, 3, 'intermediate'), -- Deutsch
(3, 1, 'native'),  -- Русский
(3, 2, 'intermediate'); -- English

-- Insert sample projects
INSERT INTO projects (client_id, title, description, budget_min, budget_max, status) VALUES
(4, 'Разработка интернет-магазина', 'Требуется разработать современный интернет-магазин с использованием React и Node.js', 100000.00, 200000.00, 'open'),
(4, 'Редизайн корпоративного сайта', 'Необходимо обновить дизайн существующего корпоративного сайта', 50000.00, 100000.00, 'in_progress'),
(5, 'SEO-оптимизация сайта', 'Требуется провести SEO-оптимизацию интернет-магазина', 30000.00, 60000.00, 'completed');

-- Insert project skills
INSERT INTO project_skills (project_id, skill_id) VALUES
(1, 1), -- JavaScript
(1, 3), -- React
(1, 4), -- Node.js
(2, 7), -- UI Design
(2, 8), -- UX Design
(3, 12); -- SEO

-- Insert proposals
INSERT INTO proposals (project_id, freelancer_id, cover_letter, price, status) VALUES
(1, 1, 'Имею большой опыт разработки интернет-магазинов на React и Node.js', 150000.00, 'accepted'),
(2, 2, 'Готова предложить современный дизайн для вашего сайта', 75000.00, 'accepted'),
(3, 3, 'Предлагаю комплексный подход к SEO-оптимизации', 45000.00, 'accepted');

-- Insert reviews
INSERT INTO reviews (project_id, client_id, freelancer_id, rating, comment) VALUES
(3, 5, 3, 5, 'Отличная работа по SEO-оптимизации, результаты превзошли ожидания'),
(2, 4, 2, 5, 'Прекрасный дизайн, все сделано в срок'),
(1, 4, 1, 4, 'Хорошая работа, магазин работает отлично');

-- Insert messages
INSERT INTO messages (sender_id, receiver_id, content, is_read) VALUES
(4, 1, 'Здравствуйте! Готовы обсудить детали проекта?', true),
(1, 4, 'Добрый день! Да, конечно. Какие у вас есть вопросы?', true),
(5, 3, 'Добрый день! Нужна консультация по SEO', false);

-- Insert saved freelancers
INSERT INTO saved_freelancers (client_id, freelancer_id) VALUES
(4, 1),
(4, 2),
(5, 3); 