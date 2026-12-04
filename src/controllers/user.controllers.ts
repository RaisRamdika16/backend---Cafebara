// import type { Request, Response } from 'express';
// import jwt from 'jsonwebtoken';
// import pool from '../config/database.js';
// import { jwtSecret } from '../middleware/token.js';

// // Get All User
// export const getAllUsers = async (req: Request, res: Response) => {
//   try {
//     const [rows] = await pool.query(
//       'SELECT id_user, nama, email, roles FROM tb_users'
//     );

//     res.status(200).json({
//       message: 'Success!',
//       data: rows
//     });
//   } catch (error) {
//     console.error('Gagal mengambil data user:', error);
//     res.status(500).json({
//       message: 'Internal server error'
//     });
//   }
// };

// // Login
// export async function login(req: Request, res: Response) {
//   try {
//     const { email, password } = req.body;

//     const [rows]: any = await pool.query(
//       'SELECT * FROM tb_users WHERE email = ? AND pass = ?',
//       [email, password]
//     );

//     if (rows.length === 0) {
//       return res.status(401).json({ message: 'Email atau password salah' });
//     }

//     const user = rows[0];

//     const token = jwt.sign(
//       { id_user: user.id_user, nama: user.nama, roles: user.roles },
//       jwtSecret,
//       { expiresIn: '1h' }
//     );

//     res.status(200).json({
//       message: 'Login berhasil',
//       token: token
//     });
//   } catch (error) {
//     console.error('Gagal login:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// }

// // Register
// export async function register(req: Request, res: Response) {
//   const { nama, email, password, roles } = req.body;

//   try {
//     const userRole = roles || 'pelanggan';

//     await pool.query(
//       'INSERT INTO tb_users (nama, email, pass, roles) VALUES (?, ?, ?, ?)',
//       [nama, email, password, userRole]
//     );

//     res.status(201).json({
//       message: 'Registrasi berhasil'
//     });
//   } catch (error) {
//     console.error('Gagal melakukan registrasi:', error);
//     res.status(500).json({
//       message: 'Internal server error'
//     });
//   }
// }

// // Get User ID
// export async function getUserById(req: Request, res: Response) {
//   try {
//     const loggedInUserId = (req as any).user.id_user;

//     const [rows]: any = await pool.query(
//       'SELECT id_user, nama, email, roles FROM tb_users WHERE id_user = ?',
//       [loggedInUserId]
//     );

//     res.status(200).json({
//       message: 'Success!',
//       data: rows[0]
//     });
//   } catch (error) {
//     console.error('Gagal mengambil detail user:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// }

// // Update User
// export async function updateUser(req: Request, res: Response) {
//   try {
//     const { nama, email, password, roles } = req.body;

//     await pool.query(
//       'UPDATE tb_users SET nama = ?, email = ?, pass = ?, roles = ? WHERE id_user = ?',
//       [nama, email, password, roles, req.params.id]
//     );

//     res.status(200).json({ message: 'Data user berhasil diupdate' });
//   } catch (error) {
//     console.error('Gagal update user:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// }

// // Delete User
// export async function deleteUser(req: Request, res: Response) {
//   try {
//     await pool.query('DELETE FROM tb_users WHERE id_user = ?', [req.params.id]);
//     res.status(200).json({ message: 'Akun berhasil dihapus' });
//   } catch (error) {
//     console.error('Gagal menghapus user:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// }