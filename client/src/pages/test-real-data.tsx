import { useState, useEffect } from 'react';

export default function TestRealData() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('=== TESTING REAL DATA CONNECTION ===');
    
    const testAPIs = async () => {
      try {
        // Test customer analytics
        console.log('Testing /api/customer-analytics...');
        const customerResponse = await fetch('/api/customer-analytics');
        const customerData = await customerResponse.json();
        console.log('CUSTOMER DATA RECEIVED:', customerData);

        // Test inventory
        console.log('Testing /api/inventory...');
        const inventoryResponse = await fetch('/api/inventory');
        const inventoryData = await inventoryResponse.json();
        console.log('INVENTORY DATA RECEIVED:', inventoryData);

        // Test POS customers
        console.log('Testing /api/pos/customers...');
        const posResponse = await fetch('/api/pos/customers');
        const posData = await posResponse.json();
        console.log('POS DATA RECEIVED:', posData);

        setData({
          customers: customerData,
          inventory: inventoryData,
          pos: posData
        });
        setLoading(false);
        console.log('=== ALL DATA LOADED SUCCESSFULLY ===');
      } catch (error) {
        console.error('DATA LOADING FAILED:', error);
        setLoading(false);
      }
    };

    testAPIs();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px', fontSize: '18px', color: 'red' }}>
        <h1>TESTING REAL DATA CONNECTION...</h1>
        <p>Check console for logs...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h1 style={{ color: 'green' }}>REAL DATA TEST RESULTS</h1>
      
      <h2>Customer Analytics:</h2>
      <pre style={{ background: '#f0f0f0', padding: '10px' }}>
        {JSON.stringify(data?.customers, null, 2)}
      </pre>
      
      <h2>Inventory Data:</h2>
      <pre style={{ background: '#f0f0f0', padding: '10px' }}>
        {JSON.stringify(data?.inventory, null, 2)}
      </pre>
      
      <h2>POS Customers:</h2>
      <pre style={{ background: '#f0f0f0', padding: '10px' }}>
        {JSON.stringify(data?.pos, null, 2)}
      </pre>
    </div>
  );
}