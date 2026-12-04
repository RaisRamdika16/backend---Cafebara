import type { Request, Response } from 'express';
import pool from '../config/database.js';

export async function categories(req: Request, res: Response) {
  try {
    const [rows] = await pool.query('SELECT * FROM tb_categories');
    res.status(200).json({
      message: 'Success!',
      data: rows
    });
  } catch (error) {
    console.error('Gagal mengambil kategori:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}