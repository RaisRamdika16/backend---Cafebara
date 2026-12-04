// import type { NextFunction, Request, Response } from "express";

// export const normalizeRole = (role: unknown): string =>
//   String(role ?? "").trim().toLowerCase();

// export const onlyAdmin = (req: Request, res: Response, next: NextFunction) => {
//   const tokenRole = (req as any).user?.roles ?? (req as any).user?.role;
//   const role = normalizeRole(tokenRole);

//   if (role !== "admin") {
//     return res.status(403).json({
//       message: "Ditolak",
//       role_di_token: tokenRole ?? role,
//     });
//   }

//   next();
// };
