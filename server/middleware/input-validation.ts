import { Request, Response, NextFunction } from 'express';
import DOMPurify from 'isomorphic-dompurify';

export const sanitizeInput = (req: Request, res: Response, next: NextFunction) => {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body);
  }
  
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeObject(req.query);
  }
  
  next();
};

function sanitizeObject(obj: any): any {
  if (obj === null || obj === undefined) {
    return obj;
  }
  
  if (typeof obj === 'string') {
    return DOMPurify.sanitize(obj.trim());
  }
  
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  }
  
  if (typeof obj === 'object') {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(obj)) {
      const cleanKey = DOMPurify.sanitize(key);
      sanitized[cleanKey] = sanitizeObject(value);
    }
    return sanitized;
  }
  
  return obj;
}

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

export const validateCreditScore = (score: string): boolean => {
  const validScores = ['750+', '700-749', '650-699', '600-649', 'under-600'];
  return validScores.includes(score);
};

export const validateBusinessInput = (req: Request, res: Response, next: NextFunction) => {
  const { email, phone, creditScore } = req.body;
  
  if (email && !validateEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  
  if (phone && !validatePhone(phone)) {
    return res.status(400).json({ error: 'Invalid phone number format' });
  }
  
  if (creditScore && !validateCreditScore(creditScore)) {
    return res.status(400).json({ error: 'Invalid credit score range' });
  }
  
  next();
};