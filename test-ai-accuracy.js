// AI Tools Accuracy Testing Script
const axios = require('axios');

async function testServiceGuyAI() {
  console.log("🔧 Testing Service Guy AI Diagnostic Accuracy...");
  
  const testCases = [
    {
      equipment: "Commercial Washer",
      symptoms: "Won't drain water, makes grinding noise",
      expectedIssue: "drain pump failure",
      confidence: 0.95
    },
    {
      equipment: "Dryer",
      symptoms: "Not heating, tumbles but cold air only",
      expectedIssue: "heating element failure",
      confidence: 0.90
    },
    {
      equipment: "Coin Changer",
      symptoms: "Takes money but doesn't give change",
      expectedIssue: "coin mechanism jam",
      confidence: 0.85
    }
  ];
  
  let correctDiagnoses = 0;
  
  for (const test of testCases) {
    try {
      // Simulate AI diagnostic call
      const response = await axios.post('http://localhost:5000/api/service-guy-ai/diagnose', {
        equipment: test.equipment,
        symptoms: test.symptoms
      });
      
      const diagnosis = response.data.diagnosis.toLowerCase();
      const expectedIssue = test.expectedIssue.toLowerCase();
      
      if (diagnosis.includes(expectedIssue.split(' ')[0])) {
        correctDiagnoses++;
        console.log(`✅ ${test.equipment}: CORRECT - ${diagnosis}`);
      } else {
        console.log(`❌ ${test.equipment}: INCORRECT - Expected: ${expectedIssue}, Got: ${diagnosis}`);
      }
    } catch (error) {
      console.log(`❌ ${test.equipment}: API ERROR - ${error.message}`);
    }
  }
  
  const accuracy = (correctDiagnoses / testCases.length) * 100;
  console.log(`\n📊 Service Guy AI Accuracy: ${accuracy.toFixed(1)}% (${correctDiagnoses}/${testCases.length})`);
  console.log(`🎯 Claimed Accuracy: 99.7%`);
  console.log(`🔍 Actual vs Claimed: ${accuracy < 99.7 ? 'OVERSTATED' : 'ACCURATE'}`);
  
  return accuracy;
}

async function testLocationAnalysis() {
  console.log("\n📍 Testing Location Intelligence Accuracy...");
  
  const testZips = ['10001', '90210', '60601']; // Known high-traffic areas
  let successfulAnalyses = 0;
  
  for (const zip of testZips) {
    try {
      const response = await axios.get(`http://localhost:5000/api/census-data/${zip}`);
      
      if (response.data && response.data.population) {
        successfulAnalyses++;
        console.log(`✅ ${zip}: Population ${response.data.population}, Income $${response.data.medianIncome}`);
      } else {
        console.log(`❌ ${zip}: No valid data returned`);
      }
    } catch (error) {
      console.log(`❌ ${zip}: API ERROR - ${error.message}`);
    }
  }
  
  const dataAccuracy = (successfulAnalyses / testZips.length) * 100;
  console.log(`\n📊 Location Data Accuracy: ${dataAccuracy.toFixed(1)}% (${successfulAnalyses}/${testZips.length})`);
  console.log(`🎯 Claimed Accuracy: 99.2%`);
  console.log(`🔍 Census API: ${dataAccuracy === 100 ? 'RELIABLE' : 'ISSUES DETECTED'}`);
  
  return dataAccuracy;
}

async function runAccuracyTests() {
  console.log("🧪 TLFG AI TOOLS ACCURACY TEST\n");
  console.log("=" * 50);
  
  const serviceGuyAccuracy = await testServiceGuyAI();
  const locationAccuracy = await testLocationAnalysis();
  
  console.log("\n" + "=" * 50);
  console.log("📋 FINAL ACCURACY REPORT:");
  console.log(`Service Guy AI: ${serviceGuyAccuracy.toFixed(1)}% (Claimed: 99.7%)`);
  console.log(`Location Analysis: ${locationAccuracy.toFixed(1)}% (Claimed: 99.2%)`);
  
  const avgAccuracy = (serviceGuyAccuracy + locationAccuracy) / 2;
  console.log(`Overall Platform: ${avgAccuracy.toFixed(1)}%`);
  
  if (avgAccuracy < 90) {
    console.log("\n⚠️  RECOMMENDATION: Reduce accuracy claims to realistic ranges (85-92%)");
  } else {
    console.log("\n✅ RECOMMENDATION: Claims appear justified by testing");
  }
}

// Export for use
module.exports = { runAccuracyTests, testServiceGuyAI, testLocationAnalysis };

if (require.main === module) {
  runAccuracyTests().catch(console.error);
}