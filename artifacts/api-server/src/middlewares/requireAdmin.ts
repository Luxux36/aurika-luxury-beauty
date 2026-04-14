import { Request, Response, NextFunction } from "express";

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers["authorization"];
  const raw = Array.isArray(authHeader) ? authHeader[0] : authHeader;

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    res.status(500).json({ error: "Admin not configured" });
    return;
  }

  const expectedToken = `Bearer ${Buffer.from(`admin:${adminPassword}`).toString("base64")}`;
  if (raw !== expectedToken) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  next();
}
