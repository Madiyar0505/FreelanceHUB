-- Поиск фрилансеров по навыкам
SELECT DISTINCT
    u.id,
    up.first_name,
    up.last_name,
    fp.title,
    fp.hourly_rate,
    fp.rating,
    fp.reviews_count
FROM users u
JOIN user_profiles up ON u.id = up.user_id
JOIN freelancer_profiles fp ON u.id = fp.user_id
JOIN freelancer_skills fs ON fp.user_id = fs.freelancer_id
JOIN skills s ON fs.skill_id = s.id
WHERE s.name IN ('React', 'Node.js')
AND fp.availability_status = 'available'
ORDER BY fp.rating DESC;

-- Поиск проектов по категории и бюджету
SELECT 
    p.id,
    p.title,
    p.description,
    p.budget_min,
    p.budget_max,
    p.status,
    up.first_name AS client_first_name,
    up.last_name AS client_last_name
FROM projects p
JOIN users u ON p.client_id = u.id
JOIN user_profiles up ON u.id = up.user_id
JOIN project_skills ps ON p.id = ps.project_id
JOIN skills s ON ps.skill_id = s.id
WHERE s.category = 'Development'
AND p.budget_max >= 100000
AND p.status = 'open'
ORDER BY p.created_at DESC;

-- Получение детальной информации о фрилансере
SELECT 
    u.email,
    up.first_name,
    up.last_name,
    up.location,
    up.bio,
    fp.title,
    fp.hourly_rate,
    fp.rating,
    fp.completed_projects,
    GROUP_CONCAT(DISTINCT s.name) AS skills,
    GROUP_CONCAT(DISTINCT l.name) AS languages
FROM users u
JOIN user_profiles up ON u.id = up.user_id
JOIN freelancer_profiles fp ON u.id = fp.user_id
LEFT JOIN freelancer_skills fs ON fp.user_id = fs.freelancer_id
LEFT JOIN skills s ON fs.skill_id = s.id
LEFT JOIN freelancer_languages fl ON fp.user_id = fl.freelancer_id
LEFT JOIN languages l ON fl.language_id = l.id
WHERE u.id = 1
GROUP BY u.id;

-- Получение списка предложений по проекту
SELECT 
    p.title AS project_title,
    up.first_name,
    up.last_name,
    fp.rating,
    pr.price,
    pr.cover_letter,
    pr.status,
    pr.created_at
FROM proposals pr
JOIN projects p ON pr.project_id = p.id
JOIN freelancer_profiles fp ON pr.freelancer_id = fp.user_id
JOIN user_profiles up ON fp.user_id = up.user_id
WHERE p.id = 1
ORDER BY fp.rating DESC;

-- Получение статистики по фрилансеру
SELECT 
    up.first_name,
    up.last_name,
    COUNT(DISTINCT p.id) AS total_projects,
    AVG(r.rating) AS avg_rating,
    COUNT(DISTINCT r.id) AS total_reviews,
    SUM(CASE WHEN p.status = 'completed' THEN 1 ELSE 0 END) AS completed_projects
FROM users u
JOIN user_profiles up ON u.id = up.user_id
JOIN freelancer_profiles fp ON u.id = fp.user_id
LEFT JOIN proposals pr ON fp.user_id = pr.freelancer_id
LEFT JOIN projects p ON pr.project_id = p.id
LEFT JOIN reviews r ON fp.user_id = r.freelancer_id
WHERE u.id = 1
GROUP BY u.id;

-- Поиск похожих фрилансеров
SELECT DISTINCT
    up2.first_name,
    up2.last_name,
    fp2.title,
    fp2.rating,
    COUNT(DISTINCT s2.id) AS matching_skills
FROM freelancer_skills fs1
JOIN skills s1 ON fs1.skill_id = s1.id
JOIN freelancer_skills fs2 ON s1.id = fs2.skill_id
JOIN freelancer_profiles fp2 ON fs2.freelancer_id = fp2.user_id
JOIN user_profiles up2 ON fp2.user_id = up2.user_id
WHERE fs1.freelancer_id = 1
AND fs2.freelancer_id != 1
GROUP BY fp2.user_id
HAVING matching_skills >= 2
ORDER BY matching_skills DESC, fp2.rating DESC;

-- Получение непрочитанных сообщений
SELECT 
    m.id,
    sender.first_name AS sender_first_name,
    sender.last_name AS sender_last_name,
    m.content,
    m.created_at
FROM messages m
JOIN user_profiles sender ON m.sender_id = sender.user_id
WHERE m.receiver_id = 1
AND m.is_read = FALSE
ORDER BY m.created_at DESC;

-- Топ фрилансеров по рейтингу
SELECT 
    up.first_name,
    up.last_name,
    fp.title,
    fp.rating,
    fp.reviews_count,
    fp.completed_projects,
    fp.hourly_rate
FROM freelancer_profiles fp
JOIN user_profiles up ON fp.user_id = up.user_id
WHERE fp.reviews_count >= 5
ORDER BY fp.rating DESC, fp.reviews_count DESC
LIMIT 10;

-- Анализ успешности проектов по категориям
SELECT 
    s.category,
    COUNT(DISTINCT p.id) AS total_projects,
    AVG(r.rating) AS avg_rating,
    AVG(p.budget_max - p.budget_min) AS avg_budget_range
FROM projects p
JOIN project_skills ps ON p.id = ps.project_id
JOIN skills s ON ps.skill_id = s.id
LEFT JOIN reviews r ON p.id = r.project_id
WHERE p.status = 'completed'
GROUP BY s.category
ORDER BY avg_rating DESC; 