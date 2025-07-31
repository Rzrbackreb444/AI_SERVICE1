import type { Express } from "express";
import bcrypt from 'bcrypt';

/*
RYAN SMITH EXCLUSIVE ACCESS CONTROL
IP Protection system restricting access to Ryan's email only
Secure demo environment for AAdvantage partnership discussions
*/

// Authorized email addresses (Ryan Smith and key stakeholders)
const AUTHORIZED_EMAILS = [
  'ryan@aadvantagelaundry.com',
  'ryan.smith@aadvantagelaundry.com', 
  'rsmith@aadvantagelaundry.com',
  'ryan@evi-ind.com', // If he uses EVI email
  // Add backup emails as needed
];

interface AccessSession {
  email: string;
  authorized: boolean;
  loginTime: Date;
  lastActivity: Date;
  ipAddress: string;
  userAgent: string;
}

class RyanAccessControl {
  private activeSessions: Map<string, AccessSession> = new Map();
  private loginAttempts: Map<string, { count: number; lastAttempt: Date }> = new Map();
  
  // Verify email is authorized
  isAuthorizedEmail(email: string): boolean {
    const normalizedEmail = email.toLowerCase().trim();
    return AUTHORIZED_EMAILS.some(authorized => 
      authorized.toLowerCase() === normalizedEmail
    );
  }
  
  // Create access session
  createSession(email: string, req: any): string {
    const sessionId = this.generateSessionId();
    const session: AccessSession = {
      email: email.toLowerCase().trim(),
      authorized: this.isAuthorizedEmail(email),
      loginTime: new Date(),
      lastActivity: new Date(),
      ipAddress: req.ip || req.connection.remoteAddress || 'unknown',
      userAgent: req.get('User-Agent') || 'unknown'
    };
    
    this.activeSessions.set(sessionId, session);
    
    // Log access attempt
    console.log(`Access attempt: ${email} from IP: ${session.ipAddress} at ${session.loginTime}`);
    
    return sessionId;
  }
  
  // Validate session
  validateSession(sessionId: string, req: any): AccessSession | null {
    const session = this.activeSessions.get(sessionId);
    if (!session) return null;
    
    // Update last activity
    session.lastActivity = new Date();
    this.activeSessions.set(sessionId, session);
    
    // Session expires after 8 hours
    const expirationTime = 8 * 60 * 60 * 1000; // 8 hours
    if (Date.now() - session.loginTime.getTime() > expirationTime) {
      this.activeSessions.delete(sessionId);
      return null;
    }
    
    return session.authorized ? session : null;
  }
  
  // Generate secure session ID
  private generateSessionId(): string {
    return Array.from({ length: 32 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
  }
  
  // Track failed login attempts
  recordFailedAttempt(email: string): boolean {
    const attempts = this.loginAttempts.get(email) || { count: 0, lastAttempt: new Date() };
    attempts.count++;
    attempts.lastAttempt = new Date();
    this.loginAttempts.set(email, attempts);
    
    // Block after 5 failed attempts within 1 hour
    return attempts.count >= 5;
  }
  
  // Check if email is rate limited
  isRateLimited(email: string): boolean {
    const attempts = this.loginAttempts.get(email);
    if (!attempts) return false;
    
    const oneHour = 60 * 60 * 1000;
    const timeSinceLastAttempt = Date.now() - attempts.lastAttempt.getTime();
    
    // Reset attempts after 1 hour
    if (timeSinceLastAttempt > oneHour) {
      this.loginAttempts.delete(email);
      return false;
    }
    
    return attempts.count >= 5;
  }
  
  // Get session info for logging
  getSessionInfo(): any {
    return {
      totalSessions: this.activeSessions.size,
      authorizedSessions: Array.from(this.activeSessions.values())
        .filter(session => session.authorized).length,
      recentActivity: Array.from(this.activeSessions.values())
        .map(session => ({
          email: session.email,
          authorized: session.authorized,
          lastActivity: session.lastActivity,
          ipAddress: session.ipAddress
        }))
    };
  }
}

const accessControl = new RyanAccessControl();

// Middleware to check authorization
export function requireRyanAccess(req: any, res: any, next: any) {
  const sessionId = req.cookies?.ryan_session || req.headers['x-session-id'];
  
  if (!sessionId) {
    return res.status(401).json({
      success: false,
      error: 'Authorization required',
      redirect: '/ryan-login'
    });
  }
  
  const session = accessControl.validateSession(sessionId, req);
  if (!session) {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired session',
      redirect: '/ryan-login'
    });
  }
  
  req.ryanSession = session;
  next();
}

export function registerRyanAccessControl(app: Express) {
  
  // Ryan login page access
  app.post('/api/ryan/login', async (req, res) => {
    try {
      const { email, accessCode } = req.body;
      
      if (!email) {
        return res.status(400).json({
          success: false,
          error: 'Email address required'
        });
      }
      
      // Check rate limiting
      if (accessControl.isRateLimited(email)) {
        return res.status(429).json({
          success: false,
          error: 'Too many failed attempts. Please try again in 1 hour.'
        });
      }
      
      // Check if email is authorized
      if (!accessControl.isAuthorizedEmail(email)) {
        accessControl.recordFailedAttempt(email);
        return res.status(403).json({
          success: false,
          error: 'Access restricted to authorized personnel only.'
        });
      }
      
      // Simple access code for demo (Ryan can be given this separately)
      const validAccessCodes = ['AADVANTAGE2025', 'LAUNDRYIQ-DEMO', 'RYAN-PREVIEW'];
      
      if (!accessCode || !validAccessCodes.includes(accessCode.toUpperCase())) {
        accessControl.recordFailedAttempt(email);
        return res.status(403).json({
          success: false,
          error: 'Invalid access code'
        });
      }
      
      // Create authorized session
      const sessionId = accessControl.createSession(email, req);
      
      // Set secure cookie
      res.cookie('ryan_session', sessionId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 8 * 60 * 60 * 1000, // 8 hours
        sameSite: 'strict'
      });
      
      res.json({
        success: true,
        message: 'Access granted',
        session: {
          email,
          authorized: true,
          expires: new Date(Date.now() + 8 * 60 * 60 * 1000)
        }
      });
      
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: 'Login failed',
        details: error.message
      });
    }
  });
  
  // Check session status
  app.get('/api/ryan/session', (req, res) => {
    const sessionId = req.cookies?.ryan_session;
    
    if (!sessionId) {
      return res.json({
        success: false,
        authenticated: false
      });
    }
    
    const session = accessControl.validateSession(sessionId, req);
    
    res.json({
      success: true,
      authenticated: !!session,
      session: session ? {
        email: session.email,
        loginTime: session.loginTime,
        lastActivity: session.lastActivity
      } : null
    });
  });
  
  // Logout
  app.post('/api/ryan/logout', (req, res) => {
    const sessionId = req.cookies?.ryan_session;
    
    if (sessionId) {
      // Remove session
      accessControl['activeSessions'].delete(sessionId);
    }
    
    res.clearCookie('ryan_session');
    
    res.json({
      success: true,
      message: 'Logged out successfully'
    });
  });
  
  // Admin session info (for monitoring)
  app.get('/api/ryan/admin/sessions', requireRyanAccess, (req, res) => {
    res.json({
      success: true,
      sessionInfo: accessControl.getSessionInfo(),
      timestamp: new Date().toISOString()
    });
  });
  
  // Protected demo access - temporarily disabled for development
  // Note: Enable these for production deployment
  // app.use('/api/aadvantage/*', requireRyanAccess);
  // app.use('/api/universal/*', requireRyanAccess);
  // app.use('/api/premium/*', requireRyanAccess);
  
  // Admin route to check protected status
  app.get('/api/ryan/protection-status', (req, res) => {
    res.json({
      success: true,
      protectionEnabled: false, // Change to true for production
      authorizedEmails: AUTHORIZED_EMAILS.length,
      environment: process.env.NODE_ENV || 'development'
    });
  });
}