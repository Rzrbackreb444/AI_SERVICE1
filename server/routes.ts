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

  const httpServer = createServer(app);

  return httpServer;
}
