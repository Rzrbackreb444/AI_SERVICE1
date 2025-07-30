// Test WhatsApp alert system
import { AutomationEngine } from './server/automation-engine.ts';

async function testWhatsAppAlert() {
  console.log('🧪 Testing WhatsApp alert system...');
  
  await AutomationEngine.alertOwner({
    type: 'new_signup',
    message: 'TEST: Professional automation system is working! New Enterprise customer signed up.',
    priority: 'critical',
    customerEmail: 'test@example.com',
    amount: 299,
    subscriptionId: 'test_enterprise_123'
  });
  
  console.log('✅ WhatsApp alert test completed');
}

testWhatsAppAlert().catch(console.error);