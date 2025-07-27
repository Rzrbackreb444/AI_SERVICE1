import bcrypt from 'bcrypt';
import session from 'express-session';
import connectPg from 'connect-pg-simple';
import type { Express, RequestHandler } from 'express';
import { storage } from './storage';
import type { User } from '@shared/schema';

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: true,
    ttl: sessionTtl,
    tableName: "sessions",
  });
  
  return session({
    secret: process.env.SESSION_SECRET || 'dev-secret-change-in-production',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: sessionTtl,
    },
  });
}

export const requireAuth: RequestHandler = async (req, res, next) => {
  const user = (req.session as any)?.user;
  
  if (!user?.id) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  // Verify user still exists in database
  try {
    const dbUser = await storage.getUser(user.id);
    if (!dbUser) {
      delete (req.session as any).user;
      return res.status(401).json({ error: 'User not found' });
    }
    
    // Add user to request object
    (req as any).user = dbUser;
    next();
  } catch (error) {
    console.error('Auth verification error:', error);
    return res.status(500).json({ error: 'Authentication verification failed' });
  }
};

export const optionalAuth: RequestHandler = async (req, res, next) => {
  const user = (req.session as any)?.user;
  
  if (user?.id) {
    try {
      const dbUser = await storage.getUser(user.id);
      if (dbUser) {
        (req as any).user = dbUser;
      }
    } catch (error) {
      console.error('Optional auth error:', error);
    }
  }
  
  next();
};

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function setupAuth(app: Express) {
  app.set('trust proxy', 1);
  app.use(getSession());
}

declare module 'express-session' {
  interface SessionData {
    user?: {
      id: string;
      email: string;
    };
  }
}