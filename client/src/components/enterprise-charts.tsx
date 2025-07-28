import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Enterprise-grade chart components made simple for regular business owners

interface ChartProps {
  data: any[];
  title: string;
  description?: string;
  height?: number;
}

// Revenue tracking made simple
export function RevenueChart({ data, title, description, height = 300 }: ChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#666" />
            <YAxis stroke="#666" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
            <Tooltip 
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
              labelStyle={{ color: '#333' }}
            />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="#00D4FF" 
              strokeWidth={3}
              dot={{ fill: '#00D4FF', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

// Equipment efficiency visualization
export function EquipmentEfficiencyChart({ data, title, height = 250 }: ChartProps) {
  const COLORS = ['#00D4FF', '#A8E6CF', '#FF6B6B', '#F5E9D3'];
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Real-time machine performance</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value}%`, 'Efficiency']} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

// Route efficiency tracking
export function RouteEfficiencyChart({ data, title, height = 300 }: ChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Driver performance and route optimization</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="driver" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip 
              formatter={(value: number, name: string) => [
                name === 'deliveries' ? `${value} stops` : `${value} min`,
                name === 'deliveries' ? 'Deliveries' : 'Avg Time'
              ]}
            />
            <Legend />
            <Bar dataKey="deliveries" fill="#00D4FF" name="Daily Deliveries" />
            <Bar dataKey="avgTime" fill="#A8E6CF" name="Avg Stop Time" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

// Utility usage monitoring
export function UtilityUsageChart({ data, title, height = 300 }: ChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Energy consumption and cost tracking</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="day" stroke="#666" />
            <YAxis stroke="#666" tickFormatter={(value) => `$${value}`} />
            <Tooltip 
              formatter={(value: number, name: string) => [
                `$${value.toFixed(2)}`,
                name === 'electricity' ? 'Electricity' : name === 'water' ? 'Water' : 'Gas'
              ]}
            />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="electricity" 
              stackId="1" 
              stroke="#00D4FF" 
              fill="#00D4FF" 
              fillOpacity={0.6}
            />
            <Area 
              type="monotone" 
              dataKey="water" 
              stackId="1" 
              stroke="#A8E6CF" 
              fill="#A8E6CF" 
              fillOpacity={0.6}
            />
            <Area 
              type="monotone" 
              dataKey="gas" 
              stackId="1" 
              stroke="#FF6B6B" 
              fill="#FF6B6B" 
              fillOpacity={0.6}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

// ROI forecasting chart
export function ROIForecastChart({ data, title, height = 350 }: ChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Predicted return on investment based on current trends</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#666" />
            <YAxis stroke="#666" tickFormatter={(value) => `${value}%`} />
            <Tooltip 
              formatter={(value: number, name: string) => [
                `${value.toFixed(1)}%`,
                name === 'actual' ? 'Actual ROI' : name === 'predicted' ? 'Predicted ROI' : 'Target ROI'
              ]}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="actual" 
              stroke="#00D4FF" 
              strokeWidth={3}
              dot={{ fill: '#00D4FF', strokeWidth: 2, r: 4 }}
              name="Actual ROI"
            />
            <Line 
              type="monotone" 
              dataKey="predicted" 
              stroke="#A8E6CF" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#A8E6CF', strokeWidth: 2, r: 3 }}
              name="AI Prediction"
            />
            <Line 
              type="monotone" 
              dataKey="target" 
              stroke="#FF6B6B" 
              strokeWidth={2}
              strokeDasharray="10 10"
              dot={{ fill: '#FF6B6B', strokeWidth: 2, r: 3 }}
              name="Target Goal"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

// Staff efficiency tracking
export function StaffEfficiencyChart({ data, title, height = 300 }: ChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Employee productivity and performance metrics</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" stroke="#666" tickFormatter={(value) => `${value}%`} />
            <YAxis type="category" dataKey="employee" stroke="#666" width={80} />
            <Tooltip 
              formatter={(value: number) => [`${value}%`, 'Efficiency']}
            />
            <Bar 
              dataKey="efficiency" 
              fill="#00D4FF"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

// Customer satisfaction trends
export function CustomerSatisfactionChart({ data, title, height = 250 }: ChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Customer ratings and feedback trends</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="week" stroke="#666" />
            <YAxis stroke="#666" domain={[0, 5]} tickFormatter={(value) => `${value}★`} />
            <Tooltip 
              formatter={(value: number) => [`${value.toFixed(1)}★`, 'Rating']}
            />
            <Line 
              type="monotone" 
              dataKey="rating" 
              stroke="#00D4FF" 
              strokeWidth={3}
              dot={{ fill: '#00D4FF', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

// Competitor analysis chart
export function CompetitorAnalysisChart({ data, title, height = 300 }: ChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>Market positioning and competitive analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="competitor" stroke="#666" />
            <YAxis stroke="#666" tickFormatter={(value) => `$${value}`} />
            <Tooltip 
              formatter={(value: number, name: string) => [
                `$${value.toFixed(2)}`,
                name === 'ourPrice' ? 'Our Price' : 'Competitor Price'
              ]}
            />
            <Legend />
            <Bar dataKey="ourPrice" fill="#00D4FF" name="LaundryIQ Price" />
            <Bar dataKey="competitorPrice" fill="#FF6B6B" name="Competitor Price" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}