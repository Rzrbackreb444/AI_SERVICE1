import session from "express-session";
import type { Express, RequestHandler } from "express";

export function setupAuth(app: Express) {
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "laundryiq-ultimate-secret",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: false, // Set to true in production with HTTPS
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      },
    })
  );
}

export const requireAuth: RequestHandler = (req, res, next) => {
  if (!(req as any).session.userId) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  next();
};