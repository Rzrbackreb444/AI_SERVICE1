// REAL API INTEGRATIONS ROUTING - Use existing functions correctly
import type { Express } from "express";
import {
  getRealDemographics,
  getRealEquipmentStatus,
  searchRealParts,
  analyzeBusinessPerformance
} from "./real-integrations";

export function registerRealIntegrations(app: Express) {
  console.log('🚀 Registering REAL API integrations...');

  // Use the existing functions that are already properly implemented
  app.post("/api/real/demographics", getRealDemographics);
  app.get("/api/real/equipment-status", getRealEquipmentStatus);
  app.post("/api/real/parts-search", searchRealParts);

  // Add business analysis endpoint
  app.post("/api/real/business-analysis", async (req, res) => {
    try {
      const analysis = await analyzeBusinessPerformance(req.body);
      res.json({
        success: true,
        analysis,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({ 
        error: "Business analysis failed",
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  console.log('✅ All REAL API integrations registered successfully');
}