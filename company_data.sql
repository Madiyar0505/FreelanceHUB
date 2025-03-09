-- Use the database
USE freelancehub;

-- Create industries table
CREATE TABLE industries (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create job functions table
CREATE TABLE job_functions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create company sizes table
CREATE TABLE company_sizes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    range VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add reference to industries in user_profiles
ALTER TABLE user_profiles
ADD COLUMN industry_id INT,
ADD COLUMN job_function_id INT,
ADD COLUMN company_size_id INT,
ADD FOREIGN KEY (industry_id) REFERENCES industries(id),
ADD FOREIGN KEY (job_function_id) REFERENCES job_functions(id),
ADD FOREIGN KEY (company_size_id) REFERENCES company_sizes(id);

-- Insert sample industries
INSERT INTO industries (name, description) VALUES
('Информационные технологии', 'Разработка ПО, IT-услуги, облачные технологии'),
('Электронная коммерция', 'Онлайн-торговля, маркетплейсы'),
('Финансовые технологии', 'Финтех, банкинг, платежные системы'),
('Образование', 'EdTech, онлайн-обучение, образовательные платформы'),
('Здравоохранение', 'MedTech, телемедицина, медицинские технологии'),
('Медиа и развлечения', 'Контент, стриминг, игры'),
('Телекоммуникации', 'Связь, интернет-провайдеры'),
('Производство', 'Промышленность, manufacturing'),
('Розничная торговля', 'Retail, торговые сети'),
('Недвижимость', 'PropTech, строительство'),
('Транспорт и логистика', 'Перевозки, доставка'),
('Энергетика', 'Энергетический сектор, utilities'),
('Консалтинг', 'Бизнес-консультирование, аудит'),
('Реклама и маркетинг', 'Маркетинговые услуги, PR'),
('Туризм и путешествия', 'Travel Tech, гостиничный бизнес');

-- Insert sample job functions
INSERT INTO job_functions (name, category, description) VALUES
-- Технические специальности
('Разработчик', 'Technical', 'Разработка программного обеспечения'),
('Системный администратор', 'Technical', 'Администрирование IT-инфраструктуры'),
('DevOps инженер', 'Technical', 'Автоматизация развертывания и поддержки'),
('Data Scientist', 'Technical', 'Анализ данных и машинное обучение'),
('QA инженер', 'Technical', 'Тестирование и контроль качества'),

-- Дизайн
('UI/UX дизайнер', 'Design', 'Проектирование пользовательских интерфейсов'),
('Графический дизайнер', 'Design', 'Создание визуальных материалов'),
('Продуктовый дизайнер', 'Design', 'Дизайн продуктов и сервисов'),

-- Менеджмент
('Проектный менеджер', 'Management', 'Управление проектами'),
('Продуктовый менеджер', 'Management', 'Развитие продукта'),
('HR менеджер', 'Management', 'Управление персоналом'),
('Операционный директор', 'Management', 'Управление операционной деятельностью'),

-- Маркетинг
('Маркетолог', 'Marketing', 'Продвижение и маркетинг'),
('SMM специалист', 'Marketing', 'Ведение социальных сетей'),
('Контент-менеджер', 'Marketing', 'Создание и управление контентом'),

-- Продажи
('Менеджер по продажам', 'Sales', 'Продажи и работа с клиентами'),
('Аккаунт-менеджер', 'Sales', 'Работа с ключевыми клиентами'),
('Бизнес-девелопер', 'Sales', 'Развитие бизнеса'),

-- Финансы
('Финансовый аналитик', 'Finance', 'Финансовый анализ и планирование'),
('Бухгалтер', 'Finance', 'Ведение бухгалтерии'),

-- Другое
('Юрист', 'Legal', 'Юридическое сопровождение'),
('Копирайтер', 'Content', 'Создание текстов'),
('Переводчик', 'Content', 'Перевод контента');

-- Insert company sizes
INSERT INTO company_sizes (range, description) VALUES
('1-10', 'Микропредприятие'),
('11-50', 'Малое предприятие'),
('51-200', 'Среднее предприятие'),
('201-500', 'Крупное предприятие'),
('501-1000', 'Крупная компания'),
('1001-5000', 'Очень крупная компания'),
('5000+', 'Корпорация');

-- Update existing user profiles with sample data
UPDATE user_profiles SET 
    industry_id = 1,  -- IT
    job_function_id = 1,  -- Разработчик
    company_size_id = 2   -- 11-50 сотрудников
WHERE user_id IN (1, 2, 3);

UPDATE user_profiles SET 
    industry_id = 2,  -- E-commerce
    job_function_id = 12,  -- Операционный директор
    company_size_id = 3    -- 51-200 сотрудников
WHERE user_id IN (4, 5); 