-- Получение списка всех индустрий
SELECT id, name, description 
FROM industries 
ORDER BY name;

-- Получение списка должностей по категориям
SELECT 
    category,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'id', id,
            'name', name,
            'description', description
        )
    ) as functions
FROM job_functions
GROUP BY category
ORDER BY category;

-- Получение списка размеров компаний
SELECT id, range, description 
FROM company_sizes 
ORDER BY CAST(SUBSTRING_INDEX(range, '-', 1) AS SIGNED);

-- Поиск компаний по индустрии
SELECT 
    up.first_name,
    up.last_name,
    i.name as industry,
    jf.name as job_function,
    cs.range as company_size
FROM user_profiles up
JOIN industries i ON up.industry_id = i.id
JOIN job_functions jf ON up.job_function_id = jf.id
JOIN company_sizes cs ON up.company_size_id = cs.id
WHERE up.industry_id = :industry_id;

-- Статистика по индустриям
SELECT 
    i.name as industry,
    COUNT(DISTINCT up.user_id) as total_users,
    COUNT(DISTINCT CASE WHEN u.role = 'client' THEN up.user_id END) as clients,
    COUNT(DISTINCT CASE WHEN u.role = 'freelancer' THEN up.user_id END) as freelancers
FROM industries i
LEFT JOIN user_profiles up ON i.id = up.industry_id
LEFT JOIN users u ON up.user_id = u.id
GROUP BY i.id, i.name
ORDER BY total_users DESC;

-- Статистика по размерам компаний
SELECT 
    cs.range,
    COUNT(DISTINCT up.user_id) as companies,
    AVG(CASE WHEN u.role = 'client' THEN p.budget_max END) as avg_project_budget
FROM company_sizes cs
LEFT JOIN user_profiles up ON cs.id = up.company_size_id
LEFT JOIN users u ON up.user_id = u.id
LEFT JOIN projects p ON u.id = p.client_id
GROUP BY cs.id, cs.range
ORDER BY CAST(SUBSTRING_INDEX(cs.range, '-', 1) AS SIGNED);

-- Топ должностей по количеству проектов
SELECT 
    jf.name as job_function,
    jf.category,
    COUNT(DISTINCT p.id) as total_projects,
    AVG(p.budget_max) as avg_project_budget
FROM job_functions jf
JOIN user_profiles up ON jf.id = up.job_function_id
JOIN users u ON up.user_id = u.id
JOIN projects p ON u.id = p.client_id
GROUP BY jf.id, jf.name, jf.category
ORDER BY total_projects DESC
LIMIT 10;

-- Поиск фрилансеров по индустрии и навыкам
SELECT DISTINCT
    up.first_name,
    up.last_name,
    fp.title,
    i.name as industry,
    GROUP_CONCAT(DISTINCT s.name) as skills
FROM user_profiles up
JOIN freelancer_profiles fp ON up.user_id = fp.user_id
JOIN industries i ON up.industry_id = i.id
JOIN freelancer_skills fs ON fp.user_id = fs.freelancer_id
JOIN skills s ON fs.skill_id = s.id
WHERE up.industry_id = :industry_id
AND s.name IN (:skills)
GROUP BY up.user_id
ORDER BY fp.rating DESC;

-- Анализ проектов по индустриям
SELECT 
    i.name as industry,
    COUNT(DISTINCT p.id) as total_projects,
    AVG(p.budget_max) as avg_budget,
    COUNT(DISTINCT CASE WHEN p.status = 'completed' THEN p.id END) as completed_projects,
    AVG(r.rating) as avg_rating
FROM industries i
JOIN user_profiles up ON i.id = up.industry_id
JOIN users u ON up.user_id = u.id
JOIN projects p ON u.id = p.client_id
LEFT JOIN reviews r ON p.id = r.project_id
GROUP BY i.id, i.name
ORDER BY total_projects DESC; 