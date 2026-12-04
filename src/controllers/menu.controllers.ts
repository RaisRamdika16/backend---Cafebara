import type { Request, Response } from 'express';
import pool from '../config/database.js';
import cloudinary from '../config/cloudinary.js';

const uploadToCloudinary = (buffer: Buffer): Promise<string> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'cafebara-menu' },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve(result.secure_url);
      }
    );
    stream.end(buffer);
  });
};

// Get All Categories 
export async function getAllCategories(req: Request, res: Response) {
  try {
    const [rows] = await pool.query('SELECT * FROM tb_categories');
    res.status(200).json({ message: 'Success!', data: rows });
  } catch (error) {
    console.error('Gagal mengambil kategori:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Get All Menus
export async function getAllMenus(req: Request, res: Response) {
  try {
    const [rows] = await pool.query('SELECT * FROM tb_menu');
    res.status(200).json({ message: 'Success!', data: rows });
  } catch (error) {
    console.error('Gagal mengambil menu:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Create Menu (Admin)
export async function createMenu(req: Request, res: Response) {
  try {
    const { nama_menu, deskripsi, harga, id_category, foto_produk: fotoBody } = req.body;
    let foto_produk = fotoBody || null;

    if (req.file) {
      foto_produk = await uploadToCloudinary(req.file.buffer);
    }

    await pool.query(
      'INSERT INTO tb_menu (nama_menu, deskripsi, harga, foto_produk, id_category) VALUES (?, ?, ?, ?, ?)',
      [nama_menu, deskripsi, harga, foto_produk, id_category]
    );

    res.status(201).json({ message: 'Menu berhasil ditambahkan' });
  } catch (error) {
    console.error('Gagal menambah menu:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Update Menu (Admin)
export async function updateMenu(req: Request, res: Response) {
  try {
    const { nama_menu, harga, stok, id_category, foto_produk: fotoBody } = req.body;

    if (req.file) {
      const foto_produk = await uploadToCloudinary(req.file.buffer);
      await pool.query(
        'UPDATE tb_menu SET nama_menu = ?, harga = ?, stok = ?, foto_produk = ?, id_category = ? WHERE id_menu = ?',
        [nama_menu, harga, stok, foto_produk, id_category, req.params.id]
      );
    } else if (fotoBody) {
      await pool.query(
        'UPDATE tb_menu SET nama_menu = ?, harga = ?, stok = ?, foto_produk = ?, id_category = ? WHERE id_menu = ?',
        [nama_menu, harga, stok ?? null, fotoBody, id_category, req.params.id]
      );
    } else {
      await pool.query(
        'UPDATE tb_menu SET nama_menu = ?, harga = ?, stok = ?, id_category = ? WHERE id_menu = ?',
        [nama_menu, harga, stok, id_category, req.params.id]
      );
    }

    res.status(200).json({ message: 'Menu berhasil diupdate' });
  } catch (error) {
    console.error('Gagal update menu:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Delete Menu (Admin)
export async function deleteMenu(req: Request, res: Response) {
  try {
    await pool.query('DELETE FROM tb_menu WHERE id_menu = ?', [req.params.id]);
    res.status(200).json({ message: 'Menu berhasil dihapus' });
  } catch (error) {
    console.error('Gagal hapus menu:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}