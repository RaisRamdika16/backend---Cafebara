import type { Request, Response } from 'express';
import { randomBytes } from 'node:crypto';
import pool from '../config/database.js';

// Checkout Pesanan (Pelanggan)
export async function createOrder(req: Request, res: Response) {
  try {
    const id_user = (req as any).user.id_user;
    const { metode_pembayaran, items } = req.body;

    const total_harga = items.reduce((total: number, item: any) => total + item.harga * item.jumlah, 0);
    const kode_pesanan = `${Date.now().toString(36).toUpperCase()}${randomBytes(3).toString('hex').toUpperCase()}`;

    const [orderResult]: any = await pool.query(
      'INSERT INTO tb_order (kode_pesanan, id_user, total_harga, metode_pembayaran, status_pembayaran) VALUES (?, ?, ?, ?, ?)',
      [kode_pesanan, id_user, total_harga, metode_pembayaran, 'belum_bayar']
    );

    const id_order = orderResult.insertId;

    for (const item of items) {
      const subtotal = item.harga * item.jumlah;
      await pool.query(
        'INSERT INTO tb_order_items (id_order, id_menu, jumlah, harga_satuan, subtotal) VALUES (?, ?, ?, ?, ?)',
        [id_order, item.id_menu, item.jumlah, item.harga, subtotal]
      );
    }

    res.status(201).json({
      message: 'Pesanan berhasil dibuat',
      kode_pesanan: kode_pesanan,
      id_order: id_order,
      total_harga: total_harga,
      status_pembayaran: 'belum_bayar'
    });
  } catch (error) {
    console.error('Gagal membuat pesanan:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Gimik Tombol "Bayar" QRIS / Pelunasan Kasir
export async function payOrder(req: Request, res: Response) {
  try {
    await pool.query(
      'UPDATE tb_order SET status_pembayaran = ? WHERE id_order = ?',
      ['lunas', req.params.id]
    );

    res.status(200).json({ message: 'Pembayaran berhasil, pesanan lunas!' });
  } catch (error) {
    console.error('Gagal memproses pembayaran:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Get Semua Pesanan (Admin / Kasir)
export async function getAllOrders(req: Request, res: Response) {
  try {
    const [rows] = await pool.query(`
      SELECT o.*, u.nama AS nama_pelanggan 
      FROM tb_order o 
      JOIN tb_users u ON o.id_user = u.id_user 
      ORDER BY o.id_order DESC
    `);
    res.status(200).json({ message: 'Success!', data: rows });
  } catch (error) {
    console.error('Gagal mengambil data pesanan:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

// Get Riwayat Pesanan User yang Lagi Login
export async function getMyOrders(req: Request, res: Response) {
  try {
    const id_user = (req as any).user.id_user;
    const [rows] = await pool.query(
      'SELECT * FROM tb_order WHERE id_user = ? ORDER BY id_order DESC',
      [id_user]
    );
    res.status(200).json({ message: 'Success!', data: rows });
  } catch (error) {
    console.error('Gagal mengambil riwayat pesanan:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}