import express, { type Request, type Response, type NextFunction } from "express";
import session from "express-session";
import bcrypt from "bcrypt";
import { storage } from "./storage";
import { type User } from "@shared/schema";
import connectPg from "connect-pg-simple";

const PostgresSessionStore = connectPg(session);

declare module "express-session" {
  interface SessionData {
    userId: string;
    userEmail: string;
    isAuthenticated: boolean;
  }
}

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export function setupAuth(app: express.Application) {
  // Session configuration with PostgreSQL storage
  const sessionStore = new PostgresSessionStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: true,
    tableName: "sessions"
  });

  app.use(session({
    store: sessionStore,
    secret: process.env.SESSION_SECRET || "laundryiq-premium-secret-key-2025",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    },
  }));

  // Middleware to attach user to request
  app.use(async (req: Request, res: Response, next: NextFunction) => {
    if (req.session.userId && req.session.isAuthenticated) {
      try {
        const user = await storage.getUser(req.session.userId);
        if (user) {
          req.user = user;
          await storage.updateUserLastLogin(user.id);
        }
      } catch (error) {
        console.error("Error loading user:", error);
      }
    }
    next();
  });
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.isAuthenticated || !req.user) {
    return res.status(401).json({ error: "Authentication required" });
  }
  next();
}

export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}

export async function createUserSession(req: Request, user: User): Promise<void> {
  req.session.userId = user.id;
  req.session.userEmail = user.email;
  req.session.isAuthenticated = true;
  req.user = user;
}