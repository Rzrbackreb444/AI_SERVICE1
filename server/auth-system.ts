import type { Express, RequestHandler } from "express";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { storage } from "./storage";

export function setupAuthSystem(app: Express) {
  
  // User registration endpoint
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password, firstName, lastName, company, businessType } = req.body;

      if (!email || !password || !firstName || !lastName) {
        return res.status(400).json({
          error: "Missing required fields",
          message: "Email, password, first name, and last name are required"
        });
      }

      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({
          error: "User already exists", 
          message: "An account with this email already exists"
        });
      }

      // Hash password
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Create user with 3-day trial
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        firstName,
        lastName,
        company: company || null,
        businessType: businessType || null,
        subscriptionStatus: 'trial',
        subscriptionTier: 'starter',
        trialEndsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
        isVerified: true,
        loginCount: 1,
        lastLogin: new Date()
      });

      // Remove password from response
      const { password: _, ...userResponse } = user;

      res.status(201).json({
        success: true,
        user: userResponse,
        message: "Account created successfully. Your 3-day trial has started."
      });

    } catch (error: any) {
      console.error('Registration error:', error);
      res.status(500).json({
        error: "Registration failed",
        message: error.message
      });
    }
  });

  // User login endpoint
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          error: "Missing credentials",
          message: "Email and password are required"
        });
      }

      // Get user by email
      const user = await storage.getUserByEmail(email);
      if (!user || !user.password) {
        return res.status(401).json({
          error: "Invalid credentials",
          message: "Invalid email or password"
        });
      }

      // Verify password
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({
          error: "Invalid credentials",
          message: "Invalid email or password"
        });
      }

      // Update login info
      await storage.updateUserLastLogin(user.id);
      await storage.incrementLoginCount(user.id);

      // Remove password from response
      const { password: _, ...userResponse } = user;

      res.json({
        success: true,
        user: userResponse,
        message: "Login successful"
      });

    } catch (error: any) {
      console.error('Login error:', error);
      res.status(500).json({
        error: "Login failed",
        message: error.message
      });
    }
  });

  // Magic link authentication
  app.post("/api/auth/magic-link", async (req, res) => {
    try {
      const { email, firstName, lastName, company } = req.body;

      if (!email) {
        return res.status(400).json({
          error: "Email required",
          message: "Email is required for magic link authentication"
        });
      }

      // Generate secure token
      const token = crypto.randomBytes(32).toString('hex');
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

      // Check if user exists, create if not
      let user = await storage.getUserByEmail(email);
      if (!user && firstName && lastName) {
        user = await storage.createUser({
          email,
          firstName,
          lastName,
          company: company || null,
          subscriptionStatus: 'trial',
          subscriptionTier: 'starter',
          trialEndsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          isVerified: true
        });
      }

      // Store magic token
      await storage.createMagicToken({
        email,
        token,
        expiresAt
      });

      // In production, send email with magic link
      // For demo, return the token directly
      res.json({
        success: true,
        message: "Magic link sent to your email",
        // Remove this in production - only for demo
        magicLink: `/api/auth/verify?token=${token}`,
        expiresAt
      });

    } catch (error: any) {
      console.error('Magic link error:', error);
      res.status(500).json({
        error: "Magic link generation failed",
        message: error.message
      });
    }
  });

  // Verify magic link
  app.get("/api/auth/verify", async (req, res) => {
    try {
      const { token } = req.query;

      if (!token || typeof token !== 'string') {
        return res.status(400).json({
          error: "Invalid token",
          message: "Valid token is required"
        });
      }

      // Get and validate magic token
      const magicToken = await storage.getMagicToken(token);
      if (!magicToken) {
        return res.status(401).json({
          error: "Invalid or expired token",
          message: "The magic link is invalid or has expired"
        });
      }

      // Check expiration
      if (new Date() > magicToken.expiresAt) {
        return res.status(401).json({
          error: "Token expired",
          message: "The magic link has expired"
        });
      }

      // Mark token as used
      await storage.useMagicToken(token);

      // Get user
      const user = await storage.getUserByEmail(magicToken.email);
      if (!user) {
        return res.status(404).json({
          error: "User not found",
          message: "No user associated with this magic link"
        });
      }

      // Update login info
      await storage.updateUserLastLogin(user.id);
      await storage.incrementLoginCount(user.id);

      // Remove password from response
      const { password: _, ...userResponse } = user;

      res.json({
        success: true,
        user: userResponse,
        message: "Authentication successful"
      });

    } catch (error: any) {
      console.error('Magic link verification error:', error);
      res.status(500).json({
        error: "Verification failed",
        message: error.message
      });
    }
  });

  // Get current user (for checking auth status)
  app.get("/api/auth/user", async (req, res) => {
    try {
      // In production, get user ID from session/JWT
      const userId = req.query.userId as string || "demo-user-id";
      
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(401).json({
          error: "Not authenticated",
          message: "User not found"
        });
      }

      // Remove password from response
      const { password: _, ...userResponse } = user;

      res.json(userResponse);

    } catch (error: any) {
      console.error('Get user error:', error);
      res.status(500).json({
        error: "Failed to get user",
        message: error.message
      });
    }
  });

  // Simple auth middleware for protected routes
  const requireAuth: RequestHandler = async (req, res, next) => {
    try {
      // In production, implement proper JWT or session authentication
      const userId = req.headers['x-user-id'] as string || req.query.userId as string;
      
      if (!userId) {
        return res.status(401).json({
          error: "Authentication required",
          message: "Please log in to access this resource"
        });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(401).json({
          error: "Invalid authentication",
          message: "User not found"
        });
      }

      // Add user to request for use in route handlers
      (req as any).user = user;
      next();

    } catch (error) {
      res.status(500).json({
        error: "Authentication error",
        message: "Failed to verify authentication"
      });
    }
  };

  return { requireAuth };
}