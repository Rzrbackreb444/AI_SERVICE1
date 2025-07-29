export interface APIEndpoint {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  description: string;
  authentication: 'none' | 'api_key' | 'bearer_token' | 'session';
  parameters: APIParameter[];
  requestBody?: APIRequestBody;
  responses: APIResponse[];
  rateLimit: {
    requests: number;
    period: string; // '1m', '1h', '1d'
  };
  examples: APIExample[];
}

export interface APIParameter {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'array' | 'object';
  required: boolean;
  description: string;
  example?: any;
  validation?: string;
}

export interface APIRequestBody {
  contentType: 'application/json' | 'multipart/form-data' | 'application/x-www-form-urlencoded';
  schema: any;
  example: any;
}

export interface APIResponse {
  statusCode: number;
  description: string;
  schema: any;
  example: any;
}

export interface APIExample {
  title: string;
  description: string;
  request: {
    method: string;
    url: string;
    headers?: Record<string, string>;
    body?: any;
  };
  response: {
    statusCode: number;
    body: any;
  };
}

export class APIDocumentation {
  
  static getEndpoints(): APIEndpoint[] {
    return [
      {
        path: '/api/ai/diagnose-equipment',
        method: 'POST',
        description: 'AI-powered equipment diagnostic analysis using OpenAI GPT-4o',
        authentication: 'api_key',
        parameters: [],
        requestBody: {
          contentType: 'application/json',
          schema: {
            type: 'object',
            properties: {
              machineType: { type: 'string', enum: ['washer', 'dryer'] },
              symptoms: { type: 'array', items: { type: 'string' } },
              machineAge: { type: 'number' },
              brand: { type: 'string' },
              model: { type: 'string' }
            },
            required: ['machineType', 'symptoms', 'machineAge', 'brand', 'model']
          },
          example: {
            machineType: 'washer',
            symptoms: ['not spinning', 'loud noise', 'water not draining'],
            machineAge: 5,
            brand: 'Speed Queen',
            model: 'SC60'
          }
        },
        responses: [
          {
            statusCode: 200,
            description: 'Successful diagnostic analysis',
            schema: {
              type: 'object',
              properties: {
                diagnosis: { type: 'string' },
                confidence: { type: 'number' },
                urgency: { type: 'string', enum: ['low', 'medium', 'high', 'critical'] },
                estimatedCost: { type: 'number' },
                partRecommendations: { type: 'array', items: { type: 'string' } },
                preventiveMaintenance: { type: 'array', items: { type: 'string' } },
                businessImpact: { type: 'string' }
              }
            },
            example: {
              diagnosis: 'Drive belt failure causing spin issues and noise',
              confidence: 92,
              urgency: 'high',
              estimatedCost: 285,
              partRecommendations: ['Drive belt assembly', 'Belt tensioner'],
              preventiveMaintenance: ['Check belt tension monthly', 'Lubricate bearings quarterly'],
              businessImpact: 'Machine downtime could cost $120-180 daily in lost revenue'
            }
          }
        ],
        rateLimit: { requests: 100, period: '1h' },
        examples: [
          {
            title: 'Washer Diagnostic',
            description: 'Diagnose a commercial washer with spinning issues',
            request: {
              method: 'POST',
              url: '/api/ai/diagnose-equipment',
              headers: { 'Authorization': 'Bearer your-api-key', 'Content-Type': 'application/json' },
              body: {
                machineType: 'washer',
                symptoms: ['not spinning', 'loud noise'],
                machineAge: 3,
                brand: 'Huebsch',
                model: 'HC40'
              }
            },
            response: {
              statusCode: 200,
              body: {
                diagnosis: 'Drive belt slippage or bearing wear',
                confidence: 87,
                urgency: 'medium',
                estimatedCost: 195
              }
            }
          }
        ]
      },
      
      {
        path: '/api/location/analyze',
        method: 'POST',
        description: 'Analyze location demographics using US Census Bureau data',
        authentication: 'api_key',
        parameters: [],
        requestBody: {
          contentType: 'application/json',
          schema: {
            type: 'object',
            properties: {
              address: { type: 'string' },
              businessType: { type: 'string', enum: ['laundromat', 'car_wash', 'restaurant'] },
              radius: { type: 'number', default: 1 }
            },
            required: ['address']
          },
          example: {
            address: '123 Main St, Springfield, IL 62701',
            businessType: 'laundromat',
            radius: 1
          }
        },
        responses: [
          {
            statusCode: 200,
            description: 'Location analysis with demographics',
            schema: {
              type: 'object',
              properties: {
                demographics: {
                  type: 'object',
                  properties: {
                    population: { type: 'number' },
                    medianIncome: { type: 'number' },
                    renters: { type: 'number' },
                    ageMedian: { type: 'number' }
                  }
                },
                businessPotential: {
                  type: 'object',
                  properties: {
                    score: { type: 'number' },
                    factors: { type: 'array', items: { type: 'string' } }
                  }
                }
              }
            },
            example: {
              demographics: {
                population: 12847,
                medianIncome: 54230,
                renters: 6420,
                ageMedian: 34
              },
              businessPotential: {
                score: 85,
                factors: ['High renter population', 'Young demographics', 'Growing area']
              }
            }
          }
        ],
        rateLimit: { requests: 50, period: '1h' },
        examples: [
          {
            title: 'Location Analysis',
            description: 'Analyze demographics for a potential laundromat location',
            request: {
              method: 'POST',
              url: '/api/location/analyze',
              headers: { 'Authorization': 'Bearer your-api-key' },
              body: { address: '456 Oak Ave, Chicago, IL 60601' }
            },
            response: {
              statusCode: 200,
              body: {
                demographics: { population: 23451, medianIncome: 62100 },
                businessPotential: { score: 78, factors: ['High foot traffic'] }
              }
            }
          }
        ]
      },
      
      {
        path: '/api/pos/transaction',
        method: 'POST',
        description: 'Process POS transaction with payment',
        authentication: 'api_key',
        parameters: [],
        requestBody: {
          contentType: 'application/json',
          schema: {
            type: 'object',
            properties: {
              items: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    serviceType: { type: 'string', enum: ['wash', 'dry', 'fold', 'combo'] },
                    quantity: { type: 'number' },
                    price: { type: 'number' }
                  }
                }
              },
              paymentMethod: { type: 'string', enum: ['cash', 'card', 'mobile'] },
              customerId: { type: 'string' }
            },
            required: ['items', 'paymentMethod']
          },
          example: {
            items: [
              { serviceType: 'wash', quantity: 2, price: 4.50 },
              { serviceType: 'fold', quantity: 1, price: 3.00 }
            ],
            paymentMethod: 'card',
            customerId: 'cust_123'
          }
        },
        responses: [
          {
            statusCode: 200,
            description: 'Transaction processed successfully',
            schema: {
              type: 'object',
              properties: {
                transactionId: { type: 'string' },
                total: { type: 'number' },
                status: { type: 'string' },
                receiptUrl: { type: 'string' }
              }
            },
            example: {
              transactionId: 'TXN-1234567890',
              total: 12.96,
              status: 'completed',
              receiptUrl: '/receipts/TXN-1234567890'
            }
          }
        ],
        rateLimit: { requests: 1000, period: '1h' },
        examples: []
      },
      
      {
        path: '/api/integrations/connect',
        method: 'POST',
        description: 'Connect business integrations (QuickBooks, Mailchimp, etc.)',
        authentication: 'api_key',
        parameters: [],
        requestBody: {
          contentType: 'application/json',
          schema: {
            type: 'object',
            properties: {
              integration: { type: 'string', enum: ['quickbooks', 'mailchimp', 'doordash'] },
              credentials: { type: 'object' }
            },
            required: ['integration', 'credentials']
          },
          example: {
            integration: 'quickbooks',
            credentials: {
              accessToken: 'qb_access_token',
              companyId: 'qb_company_id'
            }
          }
        },
        responses: [
          {
            statusCode: 200,
            description: 'Integration connected successfully',
            schema: {
              type: 'object',
              properties: {
                success: { type: 'boolean' },
                message: { type: 'string' },
                integrationId: { type: 'string' }
              }
            },
            example: {
              success: true,
              message: 'QuickBooks connected successfully',
              integrationId: 'qb_integration_123'
            }
          }
        ],
        rateLimit: { requests: 20, period: '1h' },
        examples: []
      }
    ];
  }

  static generateOpenAPISpec(): any {
    const endpoints = this.getEndpoints();
    
    return {
      openapi: '3.0.0',
      info: {
        title: 'LaundryIQ API',
        version: '1.0.0',
        description: 'Complete AI-powered laundromat business management API',
        contact: {
          name: 'LaundryIQ Support',
          email: 'api@laundryiq.solutions',
          url: 'https://laundryiq.solutions/support'
        },
        license: {
          name: 'Commercial License',
          url: 'https://laundryiq.solutions/license'
        }
      },
      servers: [
        {
          url: 'https://api.laundryiq.solutions',
          description: 'Production server'
        },
        {
          url: 'https://sandbox-api.laundryiq.solutions',
          description: 'Sandbox server'
        }
      ],
      security: [
        {
          ApiKeyAuth: []
        }
      ],
      components: {
        securitySchemes: {
          ApiKeyAuth: {
            type: 'apiKey',
            in: 'header',
            name: 'X-API-Key'
          }
        }
      },
      paths: endpoints.reduce((paths, endpoint) => {
        paths[endpoint.path] = {
          [endpoint.method.toLowerCase()]: {
            summary: endpoint.description,
            parameters: endpoint.parameters,
            requestBody: endpoint.requestBody ? {
              required: true,
              content: {
                [endpoint.requestBody.contentType]: {
                  schema: endpoint.requestBody.schema,
                  example: endpoint.requestBody.example
                }
              }
            } : undefined,
            responses: endpoint.responses.reduce((responses, response) => {
              responses[response.statusCode] = {
                description: response.description,
                content: {
                  'application/json': {
                    schema: response.schema,
                    example: response.example
                  }
                }
              };
              return responses;
            }, {} as any),
            'x-rate-limit': endpoint.rateLimit
          }
        };
        return paths;
      }, {} as any)
    };
  }

  static generateSDKCode(language: 'javascript' | 'python' | 'php' | 'curl'): string {
    switch (language) {
      case 'javascript':
        return `
// LaundryIQ JavaScript SDK
class LaundryIQAPI {
  constructor(apiKey, baseUrl = 'https://api.laundryiq.solutions') {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  async diagnoseEquipment(data) {
    return this.request('POST', '/api/ai/diagnose-equipment', data);
  }

  async analyzeLocation(address, businessType = 'laundromat') {
    return this.request('POST', '/api/location/analyze', { address, businessType });
  }

  async processTransaction(items, paymentMethod, customerId) {
    return this.request('POST', '/api/pos/transaction', { items, paymentMethod, customerId });
  }

  async request(method, endpoint, data = null) {
    const response = await fetch(\`\${this.baseUrl}\${endpoint}\`, {
      method,
      headers: {
        'Authorization': \`Bearer \${this.apiKey}\`,
        'Content-Type': 'application/json'
      },
      body: data ? JSON.stringify(data) : null
    });

    if (!response.ok) {
      throw new Error(\`API Error: \${response.status} \${response.statusText}\`);
    }

    return response.json();
  }
}

// Usage
const api = new LaundryIQAPI('your-api-key');
const diagnosis = await api.diagnoseEquipment({
  machineType: 'washer',
  symptoms: ['not spinning'],
  machineAge: 3,
  brand: 'Speed Queen',
  model: 'SC60'
});
`;

      case 'python':
        return `
# LaundryIQ Python SDK
import requests
import json

class LaundryIQAPI:
    def __init__(self, api_key, base_url='https://api.laundryiq.solutions'):
        self.api_key = api_key
        self.base_url = base_url
        self.headers = {
            'Authorization': f'Bearer {api_key}',
            'Content-Type': 'application/json'
        }

    def diagnose_equipment(self, machine_type, symptoms, machine_age, brand, model):
        data = {
            'machineType': machine_type,
            'symptoms': symptoms,
            'machineAge': machine_age,
            'brand': brand,
            'model': model
        }
        return self._request('POST', '/api/ai/diagnose-equipment', data)

    def analyze_location(self, address, business_type='laundromat'):
        data = {'address': address, 'businessType': business_type}
        return self._request('POST', '/api/location/analyze', data)

    def _request(self, method, endpoint, data=None):
        url = f'{self.base_url}{endpoint}'
        response = requests.request(method, url, headers=self.headers, json=data)
        response.raise_for_status()
        return response.json()

# Usage
api = LaundryIQAPI('your-api-key')
diagnosis = api.diagnose_equipment(
    machine_type='washer',
    symptoms=['not spinning', 'loud noise'],
    machine_age=3,
    brand='Speed Queen',
    model='SC60'
)
`;

      case 'curl':
        return `
# LaundryIQ cURL Examples

# Equipment Diagnosis
curl -X POST https://api.laundryiq.solutions/api/ai/diagnose-equipment \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "machineType": "washer",
    "symptoms": ["not spinning", "loud noise"],
    "machineAge": 3,
    "brand": "Speed Queen",
    "model": "SC60"
  }'

# Location Analysis
curl -X POST https://api.laundryiq.solutions/api/location/analyze \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "address": "123 Main St, Springfield, IL 62701",
    "businessType": "laundromat"
  }'

# Process Transaction
curl -X POST https://api.laundryiq.solutions/api/pos/transaction \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "items": [
      {"serviceType": "wash", "quantity": 2, "price": 4.50}
    ],
    "paymentMethod": "card"
  }'
`;

      default:
        return 'Language not supported';
    }
  }

  static getRateLimits(): any {
    return {
      tiers: {
        starter: {
          requests_per_hour: 1000,
          requests_per_day: 10000,
          burst_limit: 50
        },
        professional: {
          requests_per_hour: 5000,
          requests_per_day: 50000,
          burst_limit: 200
        },
        enterprise: {
          requests_per_hour: 20000,
          requests_per_day: 200000,
          burst_limit: 1000
        }
      },
      headers: {
        'X-RateLimit-Limit': 'Total requests allowed per hour',
        'X-RateLimit-Remaining': 'Requests remaining in current hour',
        'X-RateLimit-Reset': 'Unix timestamp when limit resets'
      }
    };
  }
}