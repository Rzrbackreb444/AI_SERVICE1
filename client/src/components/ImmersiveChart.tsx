import React from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ImmersiveChartProps {
  type: 'line' | 'area' | 'bar' | 'pie';
  data: any[];
  title?: string;
  subtitle?: string;
  height?: number;
  gradient?: boolean;
  animated?: boolean;
  className?: string;
}

const ImmersiveChart: React.FC<ImmersiveChartProps> = ({
  type,
  data,
  title,
  subtitle,
  height = 300,
  gradient = true,
  animated = true,
  className = ''
}) => {
  const colors = {
    primary: '#1E40AF',
    secondary: '#3B82F6', 
    accent: '#60A5FA',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444'
  };

  const pieColors = [colors.primary, colors.secondary, colors.accent, colors.success, colors.warning, colors.danger];

  const renderChart = () => {
    switch (type) {
      case 'line':
        return (
          <LineChart data={data}>
            <defs>
              {gradient && (
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colors.primary} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={colors.primary} stopOpacity={0.1}/>
                </linearGradient>
              )}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" strokeOpacity={0.5} />
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                fontWeight: 500
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={colors.primary}
              strokeWidth={3}
              dot={{ fill: colors.primary, strokeWidth: 0, r: 6 }}
              activeDot={{ r: 8, stroke: colors.primary, strokeWidth: 2, fill: 'white' }}
              animationDuration={animated ? 1500 : 0}
            />
          </LineChart>
        );

      case 'area':
        return (
          <AreaChart data={data}>
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.primary} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={colors.primary} stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" strokeOpacity={0.5} />
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                fontWeight: 500
              }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke={colors.primary}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#areaGradient)"
              animationDuration={animated ? 1500 : 0}
            />
          </AreaChart>
        );

      case 'bar':
        return (
          <BarChart data={data}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.primary} stopOpacity={1}/>
                <stop offset="95%" stopColor={colors.secondary} stopOpacity={0.8}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" strokeOpacity={0.5} />
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                fontWeight: 500
              }}
            />
            <Bar 
              dataKey="value" 
              fill={gradient ? "url(#barGradient)" : colors.primary}
              radius={[4, 4, 0, 0]}
              animationDuration={animated ? 1500 : 0}
            />
          </BarChart>
        );

      case 'pie':
        return (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={40}
              paddingAngle={2}
              dataKey="value"
              animationDuration={animated ? 1500 : 0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                fontWeight: 500
              }}
            />
          </PieChart>
        );

      default:
        return <div></div>;
    }
  };

  return (
    <div className={`bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-6">
          {title && (
            <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
          )}
          {subtitle && (
            <p className="text-sm text-gray-600">{subtitle}</p>
          )}
        </div>
      )}
      
      <div className="relative">
        <ResponsiveContainer width="100%" height={height}>
          {renderChart()}
        </ResponsiveContainer>
        
        {/* Sharp corner accents */}
        <div className="absolute top-0 right-0 w-4 h-4">
          <div className="w-full h-0.5 bg-gradient-to-r from-transparent to-blue-500"></div>
          <div className="w-0.5 h-full bg-gradient-to-b from-blue-500 to-transparent absolute top-0 right-0"></div>
        </div>
        <div className="absolute bottom-0 left-0 w-4 h-4">
          <div className="w-full h-0.5 bg-gradient-to-l from-transparent to-blue-500 absolute bottom-0"></div>
          <div className="w-0.5 h-full bg-gradient-to-t from-blue-500 to-transparent absolute bottom-0 left-0"></div>
        </div>
      </div>
    </div>
  );
};

export default ImmersiveChart;