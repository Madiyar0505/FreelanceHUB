import { Request, Response, NextFunction } from 'express';
import pool from '../config/database';
import { RowDataPacket } from 'mysql2';

export const getProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT 
        p.*,
        up.first_name,
        up.last_name,
        GROUP_CONCAT(DISTINCT s.name) as required_skills
      FROM projects p
      JOIN user_profiles up ON p.client_id = up.user_id
      LEFT JOIN project_skills ps ON p.id = ps.project_id
      LEFT JOIN skills s ON ps.skill_id = s.id
      GROUP BY p.id
    `);

    res.json(rows);
  } catch (error) {
    next(error);
  }
};

export const getProjectById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT 
        p.*,
        up.first_name,
        up.last_name,
        GROUP_CONCAT(DISTINCT s.name) as required_skills
      FROM projects p
      JOIN user_profiles up ON p.client_id = up.user_id
      LEFT JOIN project_skills ps ON p.id = ps.project_id
      LEFT JOIN skills s ON ps.skill_id = s.id
      WHERE p.id = ?
      GROUP BY p.id
    `, [id]);

    if (!rows.length) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
};

export const createProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { 
      client_id,
      title,
      description,
      budget_min,
      budget_max,
      required_skills 
    } = req.body;

    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
      // Insert project
      const [result] = await connection.query<RowDataPacket[]>(
        'INSERT INTO projects (client_id, title, description, budget_min, budget_max, status) VALUES (?, ?, ?, ?, ?, ?)',
        [client_id, title, description, budget_min, budget_max, 'open']
      );
      const projectId = (result as any).insertId;

      // Insert required skills
      if (required_skills && required_skills.length) {
        const skillValues = required_skills.map((skillId: number) => [projectId, skillId]);
        await connection.query(
          'INSERT INTO project_skills (project_id, skill_id) VALUES ?',
          [skillValues]
        );
      }

      await connection.commit();
      res.status(201).json({ id: projectId, message: 'Project created successfully' });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    next(error);
  }
};

export const updateProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { 
      title,
      description,
      budget_min,
      budget_max,
      status,
      required_skills 
    } = req.body;

    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
      // Update project
      await connection.query(
        'UPDATE projects SET title = ?, description = ?, budget_min = ?, budget_max = ?, status = ? WHERE id = ?',
        [title, description, budget_min, budget_max, status, id]
      );

      // Update required skills
      if (required_skills) {
        await connection.query('DELETE FROM project_skills WHERE project_id = ?', [id]);
        if (required_skills.length) {
          const skillValues = required_skills.map((skillId: number) => [id, skillId]);
          await connection.query(
            'INSERT INTO project_skills (project_id, skill_id) VALUES ?',
            [skillValues]
          );
        }
      }

      await connection.commit();
      res.json({ message: 'Project updated successfully' });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    next(error);
  }
}; 