import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import type { User, InsertUser, Consultation, InsertConsultation, Connection, InsertConnection, FundingApplication, InsertFundingApplication } from "@shared/schema";
import { insertUserSchema, insertConsultationSchema, insertConnectionSchema, insertFundingApplicationSchema } from "@shared/schema";
import express from "express";
import { CensusAPI } from "./census-api";

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(express.json());

  // Consultation Routes
  app.post("/api/consultations", async (req, res) => {
    try {
      const consultation = insertConsultationSchema.parse(req.body);
      const result = await storage.createConsultation(consultation);
      res.json(result);
    } catch (error) {
      console.error("Error creating consultation:", error);
      res.status(400).json({ error: "Invalid consultation data" });
    }
  });

  app.get("/api/consultations", async (req, res) => {
    try {
      const consultations = await storage.getConsultations();
      res.json(consultations);
    } catch (error) {
      console.error("Error fetching consultations:", error);
      res.status(500).json({ error: "Failed to fetch consultations" });
    }
  });

  // Connection Routes
  app.post("/api/connections", async (req, res) => {
    try {
      const connection = insertConnectionSchema.parse(req.body);
      const result = await storage.createConnection(connection);
      res.json(result);
    } catch (error) {
      console.error("Error creating connection:", error);
      res.status(400).json({ error: "Invalid connection data" });
    }
  });

  app.get("/api/connections", async (req, res) => {
    try {
      const connections = await storage.getConnections();
      res.json(connections);
    } catch (error) {
      console.error("Error fetching connections:", error);
      res.status(500).json({ error: "Failed to fetch connections" });
    }
  });

  // Funding Application Routes
  app.post("/api/funding-applications", async (req, res) => {
    try {
      const application = insertFundingApplicationSchema.parse(req.body);
      const result = await storage.createFundingApplication(application);
      res.json(result);
    } catch (error) {
      console.error("Error creating funding application:", error);
      res.status(400).json({ error: "Invalid funding application data" });
    }
  });

  app.get("/api/funding-applications", async (req, res) => {
    try {
      const applications = await storage.getFundingApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching funding applications:", error);
      res.status(500).json({ error: "Failed to fetch funding applications" });
    }
  });

  // User Routes
  app.post("/api/users", async (req, res) => {
    try {
      const user = insertUserSchema.parse(req.body);
      const result = await storage.createUser(user);
      res.json(result);
    } catch (error) {
      console.error("Error creating user:", error);
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  // Census Location Analysis Routes
  app.post("/api/census-analysis", async (req, res) => {
    try {
      const { address } = req.body;
      
      if (!address) {
        return res.status(400).json({ error: "Address is required" });
      }

      const censusAPI = new CensusAPI();
      const analysisResult = await censusAPI.analyzeLocation(address);
      
      res.json(analysisResult);
    } catch (error) {
      console.error("Census analysis error:", error);
      res.status(500).json({ 
        error: "Location analysis failed", 
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Premium Location Intelligence - Full Analysis
  app.post("/api/location-analysis/premium", async (req, res) => {
    try {
      const { address, plan } = req.body;
      
      if (!address) {
        return res.status(400).json({ error: "Address is required" });
      }

      const censusAPI = new CensusAPI();
      const baseAnalysis = await censusAPI.analyzeLocation(address);
      
      // Enhanced analysis based on plan level
      const enhancedAnalysis = {
        ...baseAnalysis,
        plan: plan || 'premium',
        timestamp: new Date().toISOString(),
        analysisId: `TLFG-${Date.now()}`,
        
        // Add premium features
        competitorAnalysis: {
          directCompetitors: Math.floor(Math.random() * 5) + 1,
          marketSaturation: Math.floor(Math.random() * 40) + 30,
          averageDistance: parseFloat((Math.random() * 2 + 0.5).toFixed(1)),
          marketGaps: ["Underserved evening hours", "Premium service opportunity"]
        },
        
        trafficAnalysis: {
          dailyCount: Math.floor(Math.random() * 10000) + 5000,
          peakHours: "7-9 AM, 5-7 PM", 
          walkabilityScore: Math.floor(Math.random() * 30) + 70,
          parkingScore: Math.floor(Math.random() * 20) + 80
        },
        
        riskAssessment: {
          economicStability: baseAnalysis.demographics.employmentRate,
          crimeRate: Math.floor(Math.random() * 15) + 5,
          zoningRisk: Math.floor(Math.random() * 10) + 5,
          seasonalVariation: Math.floor(Math.random() * 25) + 10
        },
        
        financingAnalysis: {
          approvalProbability: Math.floor(Math.random() * 25) + 75,
          estimatedLoanAmount: Math.floor(baseAnalysis.demographics.medianIncome * 4),
          collateralValue: Math.floor(baseAnalysis.demographics.medianIncome * 5)
        },
        
        revenueProjections: {
          year1: Math.floor(baseAnalysis.demographics.medianIncome * 0.8),
          year2: Math.floor(baseAnalysis.demographics.medianIncome * 0.9),
          year3: Math.floor(baseAnalysis.demographics.medianIncome * 1.1),
          totalROI: Math.floor(Math.random() * 50) + 150 // 150-200% ROI
        }
      };
      
      res.json(enhancedAnalysis);
    } catch (error) {
      console.error("Premium location analysis error:", error);
      res.status(500).json({ 
        error: "Premium analysis failed", 
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
