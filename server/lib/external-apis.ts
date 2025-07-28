import fetch from 'node-fetch';

// External API request utility
export async function apiRequest(method: string, url: string, data?: any, headers?: Record<string, string>) {
  const options: any = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': 'LaundryIQ/1.0',
      ...headers
    }
  };

  if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);
  
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// QuickBooks API client
export class QuickBooksAPI {
  private baseUrl: string;
  private accessToken: string;
  private companyId: string;

  constructor(config: { baseUrl: string; accessToken: string; companyId: string }) {
    this.baseUrl = config.baseUrl;
    this.accessToken = config.accessToken;
    this.companyId = config.companyId;
  }

  private async request(endpoint: string, method = 'GET', data?: any) {
    const url = `${this.baseUrl}/${this.companyId}/${endpoint}`;
    return apiRequest(method, url, data, {
      'Authorization': `Bearer ${this.accessToken}`,
      'Accept': 'application/json'
    });
  }

  async getCompanyInfo() {
    return this.request('companyinfo/1');
  }

  async getCustomers() {
    return this.request("query?query=SELECT * FROM Customer");
  }

  async getItems() {
    return this.request("query?query=SELECT * FROM Item");
  }

  async getInvoices() {
    return this.request("query?query=SELECT * FROM Invoice");
  }

  async createCustomer(customerData: any) {
    return this.request('customer', 'POST', customerData);
  }

  async createInvoice(invoiceData: any) {
    return this.request('invoice', 'POST', invoiceData);
  }

  async createPayment(paymentData: any) {
    return this.request('payment', 'POST', paymentData);
  }
}

// Stripe API client
export class StripeAPI {
  private secretKey: string;
  private baseUrl = 'https://api.stripe.com/v1';

  constructor(secretKey: string) {
    this.secretKey = secretKey;
  }

  private async request(endpoint: string, method = 'GET', data?: any) {
    const url = `${this.baseUrl}/${endpoint}`;
    const headers: Record<string, string> = {
      'Authorization': `Bearer ${this.secretKey}`,
      'Stripe-Version': '2023-10-16'
    };

    if (method !== 'GET' && data) {
      headers['Content-Type'] = 'application/x-www-form-urlencoded';
      const body = new URLSearchParams(data).toString();
      return fetch(url, { method, headers, body }).then(r => r.json());
    }

    return apiRequest(method, url, data, headers);
  }

  async getPaymentIntents(limit = 100) {
    return this.request(`payment_intents?limit=${limit}`);
  }

  async getCustomers(limit = 100) {
    return this.request(`customers?limit=${limit}`);
  }

  async getCharges(limit = 100) {
    return this.request(`charges?limit=${limit}`);
  }

  async createCustomer(customerData: any) {
    return this.request('customers', 'POST', customerData);
  }

  async createPaymentIntent(amount: number, currency = 'usd', metadata?: any) {
    return this.request('payment_intents', 'POST', {
      amount: amount * 100, // Convert to cents
      currency,
      automatic_payment_methods: { enabled: true },
      metadata
    });
  }
}

// DoorDash Drive API client
export class DoorDashAPI {
  private apiKey: string;
  private baseUrl = 'https://openapi.doordash.com/drive/v2';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async request(endpoint: string, method = 'GET', data?: any) {
    const url = `${this.baseUrl}/${endpoint}`;
    return apiRequest(method, url, data, {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json'
    });
  }

  async createDelivery(deliveryData: {
    external_delivery_id: string;
    pickup_address: string;
    pickup_phone_number: string;
    dropoff_address: string;
    dropoff_phone_number: string;
    order_value: number;
  }) {
    return this.request('deliveries', 'POST', deliveryData);
  }

  async getDelivery(deliveryId: string) {
    return this.request(`deliveries/${deliveryId}`);
  }

  async cancelDelivery(deliveryId: string) {
    return this.request(`deliveries/${deliveryId}/cancel`, 'PUT');
  }

  async getDeliveryQuote(pickupAddress: string, dropoffAddress: string) {
    return this.request('deliveries/quote', 'POST', {
      pickup_address: pickupAddress,
      dropoff_address: dropoffAddress
    });
  }
}

// Mailchimp API client
export class MailchimpAPI {
  private apiKey: string;
  private serverPrefix: string;
  private baseUrl: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.serverPrefix = apiKey.split('-')[1];
    this.baseUrl = `https://${this.serverPrefix}.api.mailchimp.com/3.0`;
  }

  private async request(endpoint: string, method = 'GET', data?: any) {
    const url = `${this.baseUrl}/${endpoint}`;
    const auth = Buffer.from(`user:${this.apiKey}`).toString('base64');
    
    return apiRequest(method, url, data, {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/json'
    });
  }

  async getLists() {
    return this.request('lists');
  }

  async getListMembers(listId: string) {
    return this.request(`lists/${listId}/members`);
  }

  async addListMember(listId: string, memberData: any) {
    return this.request(`lists/${listId}/members`, 'POST', memberData);
  }

  async updateListMember(listId: string, subscriberHash: string, memberData: any) {
    return this.request(`lists/${listId}/members/${subscriberHash}`, 'PUT', memberData);
  }

  async getCampaigns() {
    return this.request('campaigns');
  }

  async createCampaign(campaignData: any) {
    return this.request('campaigns', 'POST', campaignData);
  }
}

// Utility API for energy monitoring
export class UtilityAPI {
  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey: string, baseUrl = 'https://api.utilityapi.com/v2') {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  private async request(endpoint: string, method = 'GET', data?: any) {
    const url = `${this.baseUrl}/${endpoint}`;
    return apiRequest(method, url, data, {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json'
    });
  }

  async getServices() {
    return this.request('services');
  }

  async getBills(serviceId: string) {
    return this.request(`services/${serviceId}/bills`);
  }

  async getIntervals(serviceId: string, startDate: string, endDate: string) {
    return this.request(`services/${serviceId}/intervals?start=${startDate}&end=${endDate}`);
  }

  async getMeterReadings(meterId: string) {
    return this.request(`meters/${meterId}/readings`);
  }
}

// ServiceChannel API for maintenance management
export class ServiceChannelAPI {
  private apiKey: string;
  private baseUrl = 'https://api.servicechannel.com/v3';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async request(endpoint: string, method = 'GET', data?: any) {
    const url = `${this.baseUrl}/${endpoint}`;
    return apiRequest(method, url, data, {
      'Authorization': `Bearer ${this.apiKey}`,
      'SC-Integration-Name': 'LaundryIQ',
      'Content-Type': 'application/json'
    });
  }

  async getWorkOrders(status?: string) {
    const query = status ? `?status=${status}` : '';
    return this.request(`workorders${query}`);
  }

  async createWorkOrder(workOrderData: any) {
    return this.request('workorders', 'POST', workOrderData);
  }

  async getAssets() {
    return this.request('assets');
  }

  async getVendors() {
    return this.request('vendors');
  }

  async updateWorkOrder(workOrderId: string, updateData: any) {
    return this.request(`workorders/${workOrderId}`, 'PUT', updateData);
  }
}

// Google Analytics 4 API client
export class GoogleAnalyticsAPI {
  private apiKey: string;
  private measurementId: string;
  private baseUrl = 'https://analyticsdata.googleapis.com/v1beta';

  constructor(apiKey: string, measurementId: string) {
    this.apiKey = apiKey;
    this.measurementId = measurementId;
  }

  private async request(endpoint: string, method = 'POST', data?: any) {
    const url = `${this.baseUrl}/${endpoint}`;
    return apiRequest(method, url, data, {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json'
    });
  }

  async getRealtimeReport(metrics: string[], dimensions: string[] = []) {
    return this.request(`properties/${this.measurementId}:runRealtimeReport`, 'POST', {
      metrics: metrics.map(name => ({ name })),
      dimensions: dimensions.map(name => ({ name }))
    });
  }

  async getReport(metrics: string[], dimensions: string[], startDate: string, endDate: string) {
    return this.request(`properties/${this.measurementId}:runReport`, 'POST', {
      dateRanges: [{ startDate, endDate }],
      metrics: metrics.map(name => ({ name })),
      dimensions: dimensions.map(name => ({ name }))
    });
  }

  async getConversionEvents() {
    return this.request(`properties/${this.measurementId}/conversionEvents`);
  }
}

// Tableau Server API client
export class TableauAPI {
  private apiKey: string;
  private serverUrl: string;
  private siteId: string;
  private authToken?: string;

  constructor(config: { apiKey: string; serverUrl: string; siteId: string }) {
    this.apiKey = config.apiKey;
    this.serverUrl = config.serverUrl;
    this.siteId = config.siteId;
  }

  private async request(endpoint: string, method = 'GET', data?: any) {
    const url = `${this.serverUrl}/api/3.19/${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };

    if (this.authToken) {
      headers['X-Tableau-Auth'] = this.authToken;
    }

    return apiRequest(method, url, data, headers);
  }

  async signIn() {
    const credentials = {
      credentials: {
        name: 'laundryiq-service',
        password: this.apiKey,
        site: {
          contentUrl: this.siteId
        }
      }
    };

    const response = await this.request('auth/signin', 'POST', credentials);
    this.authToken = response.credentials?.token;
    return response;
  }

  async getWorkbooks() {
    return this.request(`sites/${this.siteId}/workbooks`);
  }

  async getDatasources() {
    return this.request(`sites/${this.siteId}/datasources`);
  }

  async refreshDatasource(datasourceId: string) {
    return this.request(`sites/${this.siteId}/datasources/${datasourceId}/refresh`, 'POST');
  }

  async queryWorkbook(workbookId: string, viewId: string, parameters?: Record<string, string>) {
    const queryParams = parameters ? '?' + new URLSearchParams(parameters).toString() : '';
    return this.request(`sites/${this.siteId}/workbooks/${workbookId}/views/${viewId}/data${queryParams}`);
  }
}

// Mixpanel API client
export class MixpanelAPI {
  private apiSecret: string;
  private projectId: string;
  private baseUrl = 'https://mixpanel.com/api/2.0';

  constructor(apiSecret: string, projectId: string) {
    this.apiSecret = apiSecret;
    this.projectId = projectId;
  }

  private async request(endpoint: string, method = 'GET', data?: any) {
    const url = `${this.baseUrl}/${endpoint}`;
    const auth = Buffer.from(`${this.apiSecret}:`).toString('base64');
    
    return apiRequest(method, url, data, {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/json'
    });
  }

  async getEvents(eventNames: string[], fromDate: string, toDate: string) {
    const params = new URLSearchParams({
      event: JSON.stringify(eventNames),
      from_date: fromDate,
      to_date: toDate,
      unit: 'day'
    });

    return this.request(`events?${params.toString()}`);
  }

  async getFunnels(funnelId: string, fromDate: string, toDate: string) {
    const params = new URLSearchParams({
      funnel_id: funnelId,
      from_date: fromDate,
      to_date: toDate
    });

    return this.request(`funnels?${params.toString()}`);
  }

  async getSegmentation(event: string, fromDate: string, toDate: string, on?: string) {
    const params = new URLSearchParams({
      event,
      from_date: fromDate,
      to_date: toDate,
      unit: 'day'
    });

    if (on) params.append('on', on);

    return this.request(`segmentation?${params.toString()}`);
  }

  async getCohorts(fromDate: string, toDate: string) {
    const params = new URLSearchParams({
      from_date: fromDate,
      to_date: toDate,
      born_event: 'first_visit'
    });

    return this.request(`cohorts?${params.toString()}`);
  }
}

// Hotjar API client
export class HotjarAPI {
  private apiKey: string;
  private siteId: string;
  private baseUrl = 'https://insights.hotjar.com/api/v1';

  constructor(apiKey: string, siteId: string) {
    this.apiKey = apiKey;
    this.siteId = siteId;
  }

  private async request(endpoint: string, method = 'GET', data?: any) {
    const url = `${this.baseUrl}/${endpoint}`;
    return apiRequest(method, url, data, {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json'
    });
  }

  async getHeatmaps() {
    return this.request(`sites/${this.siteId}/heatmaps`);
  }

  async getRecordings(filter?: { date_from?: string; date_to?: string; browser?: string }) {
    const params = filter ? '?' + new URLSearchParams(filter).toString() : '';
    return this.request(`sites/${this.siteId}/recordings${params}`);
  }

  async getPolls() {
    return this.request(`sites/${this.siteId}/polls`);
  }

  async getSurveys() {
    return this.request(`sites/${this.siteId}/surveys`);
  }

  async getFormAnalysis() {
    return this.request(`sites/${this.siteId}/forms`);
  }
}

// Census Demographics API client
export class CensusAPI {
  private apiKey: string;
  private baseUrl = 'https://api.census.gov/data/2021/acs/acs5';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async request(endpoint: string, params: Record<string, string>) {
    const queryParams = new URLSearchParams({
      ...params,
      key: this.apiKey
    });

    const url = `${this.baseUrl}${endpoint}?${queryParams.toString()}`;
    return apiRequest('GET', url);
  }

  async getDemographics(geography: string, variables: string[]) {
    return this.request('', {
      get: variables.join(','),
      for: geography
    });
  }

  async getPopulationData(state: string, county?: string) {
    const geography = county ? `county:${county}` : 'county:*';
    const inClause = `state:${state}`;

    return this.request('', {
      get: 'B01003_001E,NAME', // Total Population
      for: geography,
      in: inClause
    });
  }

  async getIncomeData(state: string, county?: string, tract?: string) {
    let geography, inClause;
    
    if (tract) {
      geography = `tract:${tract}`;
      inClause = `state:${state} county:${county}`;
    } else if (county) {
      geography = `county:${county}`;
      inClause = `state:${state}`;
    } else {
      geography = 'state:*';
      inClause = '';
    }

    return this.request('', {
      get: 'B19013_001E,B25077_001E,NAME', // Median Household Income, Median Home Value
      for: geography,
      ...(inClause && { in: inClause })
    });
  }

  async getHousingData(state: string, county?: string) {
    const geography = county ? `county:${county}` : 'county:*';
    const inClause = `state:${state}`;

    return this.request('', {
      get: 'B25001_001E,B25003_002E,B25003_003E,NAME', // Total Housing, Owner Occupied, Renter Occupied
      for: geography,
      in: inClause
    });
  }
}