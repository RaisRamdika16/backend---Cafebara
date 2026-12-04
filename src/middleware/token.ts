// import express, { type Express, type Request, type Response } from 'express';
// import { randomBytes } from 'node:crypto';
// import jwt from 'jsonwebtoken';

// export const jwtSecret =
//   process.env.JWT_SECRET?.trim() || randomBytes(32).toString('hex');

// export function verifyToken(req: Request, res: Response, next: Function) {
//   const authHeader = req.headers['authorization'];
//   const token = authHeader && authHeader.split(' ')[1]; // format: "Bearer <token>"

//   if (!token) {
//     return res.status(401).json({ message: "Token tidak ditemukan" });
//   }

// try {
//     const decoded = jwt.verify(token, jwtSecret);
//     (req as any).user = decoded;
//     next();
//   } catch (error) {
//     return res.status(403).json({ message: 'Token tidak valid' });
//   }
// };
