import { Request, Response, NextFunction } from 'express';

interface RateLimitOptions {
  windowMs?: number;
  maxRequests?: number;
  message?: string;
}

class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  private windowMs: number;
  private maxRequests: number;
  private message: string;

  constructor(options: RateLimitOptions = {}) {
    this.windowMs = options.windowMs || 15 * 60 * 1000; // 15 minutes
    this.maxRequests = options.maxRequests || 100;
    this.message = options.message || 'Too many requests, please try again later';
  }

  middleware = (req: Request, res: Response, next: NextFunction) => {
    const clientId = this.getClientId(req);
    const now = Date.now();
    
    if (!this.requests.has(clientId)) {
      this.requests.set(clientId, []);
    }

    const requestTimes = this.requests.get(clientId)!;
    
    // Remove old requests outside the window
    const validRequests = requestTimes.filter(time => now - time < this.windowMs);
    this.requests.set(clientId, validRequests);

    if (validRequests.length >= this.maxRequests) {
      return res.status(429).json({
        error: this.message,
        retryAfter: Math.ceil(this.windowMs / 1000)
      });
    }

    // Add current request
    validRequests.push(now);
    this.requests.set(clientId, validRequests);

    next();
  };

  private getClientId(req: Request): string {
    // Use IP address as client identifier
    return req.ip || req.connection.remoteAddress || 'unknown';
  }
}

// Pre-configured rate limiters
export const apiRateLimiter = new RateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100,
  message: 'Too many API requests from this IP, please try again after 15 minutes'
});

export const authRateLimiter = new RateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5,
  message: 'Too many authentication attempts, please try again after 15 minutes'
});

export const paymentRateLimiter = new RateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  maxRequests: 10,
  message: 'Too many payment attempts, please try again after 1 hour'
});

export default RateLimiter;