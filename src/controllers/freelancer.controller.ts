import { Request, Response, NextFunction } from 'express';
import pool from '../config/database';
import { RowDataPacket } from 'mysql2';

export const getFreelancers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT 
        up.first_name,
        up.last_name,
        fp.*,
        GROUP_CONCAT(DISTINCT s.name) as skills,
        GROUP_CONCAT(DISTINCT l.name) as languages
      FROM freelancer_profiles fp
      JOIN user_profiles up ON fp.user_id = up.user_id
      LEFT JOIN freelancer_skills fs ON fp.user_id = fs.freelancer_id
      LEFT JOIN skills s ON fs.skill_id = s.id
      LEFT JOIN freelancer_languages fl ON fp.user_id = fl.freelancer_id
      LEFT JOIN languages l ON fl.language_id = l.id
      GROUP BY fp.user_id
    `);

    res.json(rows);
  } catch (error) {
    next(error);
  }
};

export const getFreelancerById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT 
        up.first_name,
        up.last_name,
        fp.*,
        GROUP_CONCAT(DISTINCT s.name) as skills,
        GROUP_CONCAT(DISTINCT l.name) as languages
      FROM freelancer_profiles fp
      JOIN user_profiles up ON fp.user_id = up.user_id
      LEFT JOIN freelancer_skills fs ON fp.user_id = fs.freelancer_id
      LEFT JOIN skills s ON fs.skill_id = s.id
      LEFT JOIN freelancer_languages fl ON fp.user_id = fl.freelancer_id
      LEFT JOIN languages l ON fl.language_id = l.id
      WHERE fp.user_id = ?
      GROUP BY fp.user_id
    `, [id]);

    if (!rows.length) {
      return res.status(404).json({ message: 'Freelancer not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
};

export const createFreelancer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { first_name, last_name, email, title, hourly_rate, skills, languages } = req.body;

    // Start transaction
    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
      // Insert user profile
      const [userResult] = await connection.query<RowDataPacket[]>(
        'INSERT INTO user_profiles (first_name, last_name, email) VALUES (?, ?, ?)',
        [first_name, last_name, email]
      );
      const userId = (userResult as any).insertId;

      // Insert freelancer profile
      await connection.query(
        'INSERT INTO freelancer_profiles (user_id, title, hourly_rate) VALUES (?, ?, ?)',
        [userId, title, hourly_rate]
      );

      // Insert skills
      if (skills && skills.length) {
        const skillValues = skills.map((skillId: number) => [userId, skillId]);
        await connection.query(
          'INSERT INTO freelancer_skills (freelancer_id, skill_id) VALUES ?',
          [skillValues]
        );
      }

      // Insert languages
      if (languages && languages.length) {
        const languageValues = languages.map(
          (lang: { id: number; level: string }) => [userId, lang.id, lang.level]
        );
        await connection.query(
          'INSERT INTO freelancer_languages (freelancer_id, language_id, proficiency_level) VALUES ?',
          [languageValues]
        );
      }

      await connection.commit();
      res.status(201).json({ id: userId, message: 'Freelancer created successfully' });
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

export const updateFreelancer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { title, hourly_rate, skills, languages } = req.body;

    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
      // Update freelancer profile
      await connection.query(
        'UPDATE freelancer_profiles SET title = ?, hourly_rate = ? WHERE user_id = ?',
        [title, hourly_rate, id]
      );

      // Update skills
      if (skills) {
        await connection.query('DELETE FROM freelancer_skills WHERE freelancer_id = ?', [id]);
        if (skills.length) {
          const skillValues = skills.map((skillId: number) => [id, skillId]);
          await connection.query(
            'INSERT INTO freelancer_skills (freelancer_id, skill_id) VALUES ?',
            [skillValues]
          );
        }
      }

      // Update languages
      if (languages) {
        await connection.query('DELETE FROM freelancer_languages WHERE freelancer_id = ?', [id]);
        if (languages.length) {
          const languageValues = languages.map(
            (lang: { id: number; level: string }) => [id, lang.id, lang.level]
          );
          await connection.query(
            'INSERT INTO freelancer_languages (freelancer_id, language_id, proficiency_level) VALUES ?',
            [languageValues]
          );
        }
      }

      await connection.commit();
      res.json({ message: 'Freelancer updated successfully' });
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
