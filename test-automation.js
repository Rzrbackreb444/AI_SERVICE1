// Test automation system
const { AutomationEngine } = require('./server/automation-engine.ts');

async function testAutomation() {
  console.log('🧪 Testing automation system...');
  
  // Test owner alert system
  await AutomationEngine.alertOwner({
    type: 'new_signup',
    message: 'Test automation setup - new customer signed up for Professional tier',
    priority: 'high',
    customerEmail: 'test@example.com',
    amount: 149,
    subscriptionId: 'test_12345'
  });
  
  console.log('✅ Automation test complete');
}

testAutomation().catch(console.error);