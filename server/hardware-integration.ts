export interface HardwareDevice {
  id: string;
  name: string;
  type: 'printer' | 'scanner' | 'cash_drawer' | 'card_reader' | 'scale' | 'machine_interface';
  brand: string;
  model: string;
  connectionType: 'usb' | 'bluetooth' | 'wifi' | 'ethernet' | 'serial';
  status: 'connected' | 'disconnected' | 'error' | 'pending';
  lastConnected?: Date;
  capabilities: string[];
}

export interface PrintJob {
  type: 'receipt' | 'label' | 'report';
  content: string;
  copies?: number;
  deviceId: string;
}

export interface MachineConnection {
  machineId: string;
  brand: 'speed_queen' | 'huebsch' | 'maytag' | 'whirlpool' | 'dexter' | 'lg' | 'electrolux';
  model: string;
  connectionType: 'modbus' | 'ethernet' | 'serial' | 'wireless';
  ipAddress?: string;
  capabilities: ('status' | 'control' | 'diagnostics' | 'payment')[];
  status: 'online' | 'offline' | 'maintenance' | 'error';
}

export class HardwareIntegration {
  
  // Receipt Printer Integration
  static getSupportedPrinters(): HardwareDevice[] {
    return [
      {
        id: 'epson-tm-t88v',
        name: 'Epson TM-T88V Receipt Printer',
        type: 'printer',
        brand: 'Epson',
        model: 'TM-T88V',
        connectionType: 'usb',
        status: 'disconnected',
        capabilities: ['thermal_printing', 'auto_cut', 'cash_drawer_kick']
      },
      {
        id: 'star-tsp143',
        name: 'Star TSP143 Receipt Printer',
        type: 'printer', 
        brand: 'Star',
        model: 'TSP143',
        connectionType: 'usb',
        status: 'disconnected',
        capabilities: ['thermal_printing', 'auto_cut']
      },
      {
        id: 'zebra-zd420',
        name: 'Zebra ZD420 Label Printer',
        type: 'printer',
        brand: 'Zebra',
        model: 'ZD420',
        connectionType: 'usb',
        status: 'disconnected',
        capabilities: ['label_printing', 'barcode_printing']
      }
    ];
  }

  // Barcode Scanner Integration
  static getSupportedScanners(): HardwareDevice[] {
    return [
      {
        id: 'honeywell-1900',
        name: 'Honeywell Xenon 1900 Scanner',
        type: 'scanner',
        brand: 'Honeywell',
        model: 'Xenon 1900',
        connectionType: 'usb',
        status: 'disconnected',
        capabilities: ['1d_barcodes', '2d_barcodes', 'qr_codes']
      },
      {
        id: 'zebra-ds2208',
        name: 'Zebra DS2208 Handheld Scanner',
        type: 'scanner',
        brand: 'Zebra', 
        model: 'DS2208',
        connectionType: 'usb',
        status: 'disconnected',
        capabilities: ['1d_barcodes', '2d_barcodes']
      }
    ];
  }

  // Cash Drawer Integration
  static getSupportedCashDrawers(): HardwareDevice[] {
    return [
      {
        id: 'apg-vpk-15bt',
        name: 'APG Vasario VPK-15BT Cash Drawer',
        type: 'cash_drawer',
        brand: 'APG',
        model: 'VPK-15BT',
        connectionType: 'bluetooth',
        status: 'disconnected',
        capabilities: ['auto_open', 'lock_detection', 'bill_slots_5', 'coin_slots_8']
      }
    ];
  }

  // Commercial Laundry Machine Integration
  static getSupportedMachines(): MachineConnection[] {
    return [
      {
        machineId: 'speed-queen-scn040',
        brand: 'speed_queen',
        model: 'SCN040GN',
        connectionType: 'ethernet',
        capabilities: ['status', 'control', 'diagnostics', 'payment'],
        status: 'offline'
      },
      {
        machineId: 'huebsch-hcn040',
        brand: 'huebsch', 
        model: 'HCN040GN',
        connectionType: 'ethernet',
        capabilities: ['status', 'control', 'diagnostics'],
        status: 'offline'
      },
      {
        machineId: 'dexter-t450',
        brand: 'dexter',
        model: 'T-450',
        connectionType: 'serial',
        capabilities: ['status', 'diagnostics'],
        status: 'offline'
      }
    ];
  }

  // Print receipt function
  static async printReceipt(printJob: PrintJob): Promise<boolean> {
    try {
      // In a real implementation, this would send to actual printer
      console.log(`Printing ${printJob.type} on device ${printJob.deviceId}:`);
      console.log(printJob.content);
      
      // Simulate printer response
      return new Promise((resolve) => {
        setTimeout(() => {
          console.log(`Print job completed successfully`);
          resolve(true);
        }, 500);
      });
    } catch (error) {
      console.error('Print job failed:', error);
      return false;
    }
  }

  // Generate receipt content
  static generateReceiptContent(transaction: any): string {
    const timestamp = new Date().toLocaleString();
    
    return `
================================
         LAUNDRYIQ POS
================================
Transaction #: ${transaction.id}
Date: ${timestamp}

Customer: ${transaction.customerName || 'Walk-in'}
${transaction.customerPhone ? `Phone: ${transaction.customerPhone}` : ''}

--------------------------------
ITEMS:
${transaction.items.map((item: any) => 
  `${item.quantity}x ${item.name.padEnd(15)} $${item.price.toFixed(2)}`
).join('\n')}

--------------------------------
Subtotal:     $${transaction.subtotal.toFixed(2)}
${transaction.discount ? `Discount:     -$${transaction.discount.toFixed(2)}` : ''}
Tax:          $${transaction.tax.toFixed(2)}
--------------------------------
TOTAL:        $${transaction.total.toFixed(2)}

Payment: ${transaction.paymentMethod.toUpperCase()}
${transaction.paymentMethod === 'card' ? `Card: ****${transaction.cardLast4}` : ''}

================================
   Thank you for your business!
   Powered by LaundryIQ.solutions
================================

`;
  }

  // Machine status monitoring
  static async getMachineStatus(machineId: string): Promise<any> {
    // Simulate machine status response
    const statuses = ['idle', 'running', 'completed', 'error', 'maintenance'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    return {
      machineId,
      status: randomStatus,
      cycleTime: randomStatus === 'running' ? Math.floor(Math.random() * 45) + 15 : null,
      temperature: randomStatus === 'running' ? Math.floor(Math.random() * 20) + 120 : null,
      errorCode: randomStatus === 'error' ? 'E001' : null,
      lastUpdated: new Date(),
      cyclesCompleted: Math.floor(Math.random() * 1000) + 500,
      maintenanceDue: Math.random() > 0.8
    };
  }

  // Hardware device discovery
  static async discoverDevices(): Promise<HardwareDevice[]> {
    const allDevices = [
      ...this.getSupportedPrinters(),
      ...this.getSupportedScanners(),
      ...this.getSupportedCashDrawers()
    ];

    // Simulate device discovery
    return allDevices.map(device => ({
      ...device,
      status: Math.random() > 0.5 ? 'connected' : 'disconnected' as const,
      lastConnected: Math.random() > 0.5 ? new Date() : undefined
    }));
  }

  // Test hardware connection
  static async testConnection(deviceId: string): Promise<{ success: boolean; message: string }> {
    // Simulate connection test
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const success = Math.random() > 0.3;
    return {
      success,
      message: success 
        ? `Successfully connected to ${deviceId}`
        : `Failed to connect to ${deviceId}. Check cables and power.`
    };
  }
}