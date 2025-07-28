import type { Express } from "express";
import { intelligentAI } from "./intelligent-ai-engine";

export function registerIntelligentAIRoutes(app: Express): void {
  
  // UTILITY USAGE INTELLIGENT MONITORING
  app.post("/api/ai/utility-analysis", async (req, res) => {
    try {
      const { utilityData } = req.body;
      
      const analysis = await intelligentAI.analyzeUtilityUsage(utilityData);
      
      res.json({
        success: true,
        analysis,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Utility analysis error:", error);
      res.status(500).json({ error: "Failed to analyze utility usage" });
    }
  });

  // ROI FORECASTING WITH PREDICTIVE ANALYTICS
  app.post("/api/ai/roi-forecast", async (req, res) => {
    try {
      const { businessData } = req.body;
      
      const forecast = await intelligentAI.forecastROI(businessData);
      
      res.json({
        success: true,
        forecast,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("ROI forecasting error:", error);
      res.status(500).json({ error: "Failed to generate ROI forecast" });
    }
  });

  // ROUTE OPTIMIZATION WITH AI LEARNING
  app.post("/api/ai/route-optimization", async (req, res) => {
    try {
      const { routeData } = req.body;
      
      const optimization = await intelligentAI.optimizeRoutes(routeData);
      
      res.json({
        success: true,
        optimization,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Route optimization error:", error);
      res.status(500).json({ error: "Failed to optimize routes" });
    }
  });

  // STAFF EFFICIENCY INTELLIGENT ANALYSIS
  app.post("/api/ai/staff-analysis", async (req, res) => {
    try {
      const { staffData } = req.body;
      
      const analysis = await intelligentAI.analyzeStaffEfficiency(staffData);
      
      res.json({
        success: true,
        analysis,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Staff analysis error:", error);
      res.status(500).json({ error: "Failed to analyze staff efficiency" });
    }
  });

  // COMPETITOR MONITORING WITH AI INTELLIGENCE
  app.post("/api/ai/competitor-monitoring", async (req, res) => {
    try {
      const { competitorData } = req.body;
      
      const intelligence = await intelligentAI.monitorCompetitors(competitorData);
      
      res.json({
        success: true,
        intelligence,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Competitor monitoring error:", error);
      res.status(500).json({ error: "Failed to monitor competitors" });
    }
  });

  // REGULATORY COMPLIANCE INTELLIGENT MONITORING
  app.post("/api/ai/regulatory-monitoring", async (req, res) => {
    try {
      const { locationData } = req.body;
      
      const compliance = await intelligentAI.monitorRegulations(locationData);
      
      res.json({
        success: true,
        compliance,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Regulatory monitoring error:", error);
      res.status(500).json({ error: "Failed to monitor regulations" });
    }
  });

  // EQUIPMENT DIAGNOSTICS WITH PREDICTIVE LEARNING
  app.post("/api/ai/equipment-diagnostics", async (req, res) => {
    try {
      const { equipmentData } = req.body;
      
      const diagnosis = await intelligentAI.diagnoseEquipment(equipmentData);
      
      res.json({
        success: true,
        diagnosis,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Equipment diagnostics error:", error);
      res.status(500).json({ error: "Failed to diagnose equipment" });
    }
  });

  // CUSTOMER BEHAVIOR PREDICTION
  app.post("/api/ai/customer-prediction", async (req, res) => {
    try {
      const { customerData } = req.body;
      
      const prediction = await intelligentAI.predictCustomerBehavior(customerData);
      
      res.json({
        success: true,
        prediction,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Customer prediction error:", error);
      res.status(500).json({ error: "Failed to predict customer behavior" });
    }
  });

  // COMPREHENSIVE BUSINESS INTELLIGENCE
  app.post("/api/ai/business-intelligence", async (req, res) => {
    try {
      const { allData } = req.body;
      
      const intelligence = await intelligentAI.generateBusinessIntelligence(allData);
      
      res.json({
        success: true,
        intelligence,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Business intelligence error:", error);
      res.status(500).json({ error: "Failed to generate business intelligence" });
    }
  });

  // AI EVOLUTION AND LEARNING STATUS
  app.get("/api/ai/intelligence-state", async (req, res) => {
    try {
      const state = intelligentAI.getIntelligenceState();
      
      res.json({
        success: true,
        state,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Intelligence state error:", error);
      res.status(500).json({ error: "Failed to get intelligence state" });
    }
  });

  // TRIGGER AI EVOLUTION
  app.post("/api/ai/evolve-intelligence", async (req, res) => {
    try {
      await intelligentAI.evolveIntelligence();
      
      res.json({
        success: true,
        message: "AI intelligence evolution completed",
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("AI evolution error:", error);
      res.status(500).json({ error: "Failed to evolve AI intelligence" });
    }
  });

  // COMPREHENSIVE SMART RECOMMENDATIONS
  app.post("/api/ai/smart-recommendations", async (req, res) => {
    try {
      const { context, dataType, businessGoals } = req.body;
      
      let recommendations;
      
      switch (dataType) {
        case 'utility':
          recommendations = await intelligentAI.analyzeUtilityUsage(context);
          break;
        case 'staff':
          recommendations = await intelligentAI.analyzeStaffEfficiency(context);
          break;
        case 'routes':
          recommendations = await intelligentAI.optimizeRoutes(context);
          break;
        case 'customers':
          recommendations = await intelligentAI.predictCustomerBehavior(context);
          break;
        case 'equipment':
          recommendations = await intelligentAI.diagnoseEquipment(context);
          break;
        case 'comprehensive':
          recommendations = await intelligentAI.generateBusinessIntelligence(context);
          break;
        default:
          recommendations = await intelligentAI.generateBusinessIntelligence(context);
      }
      
      res.json({
        success: true,
        recommendations,
        context: dataType,
        goals: businessGoals,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Smart recommendations error:", error);
      res.status(500).json({ error: "Failed to generate smart recommendations" });
    }
  });

  console.log("🧠 Intelligent AI routes registered successfully");
  
  // Start real data processing loop
  import("./real-data-engine").then(async ({ realDataEngine }) => {
    await realDataEngine.startRealTimeLoop();
  });
}