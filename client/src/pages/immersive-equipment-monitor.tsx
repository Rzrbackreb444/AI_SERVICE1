import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Wrench,
  Thermometer,
  Zap,
  Gauge,
  Clock,
  Cpu,
  Wifi,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Settings,
  Play,
  Pause,
  RotateCcw,
  WashingMachine,
  Timer,
  Droplets,
  Flame
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface EquipmentStatus {
  id: string;
  name: string;
  type: 'WASHER' | 'DRYER' | 'PRESS' | 'FOLDER';
  model: string;
  manufacturer: string;
  status: 'RUNNING' | 'IDLE' | 'MAINTENANCE' | 'ERROR' | 'OFFLINE';
  health: number;
  temperature: number;
  vibration: number;
  powerConsumption: number;
  cycleTime: number;
  remainingTime: number;
  totalCycles: number;
  dailyCycles: number;
  efficiency: number;
  lastMaintenance: string;
  nextMaintenance: string;
  alerts: Alert[];
  sensorData: SensorData;
  operatingMetrics: OperatingMetrics;
}

interface Alert {
  id: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  message: string;
  timestamp: string;
  acknowledged: boolean;
  estimatedCost?: number;
  actionRequired?: string;
}

interface SensorData {
  temperature: { value: number; status: 'NORMAL' | 'WARNING' | 'CRITICAL'; trend: 'UP' | 'DOWN' | 'STABLE' };
  vibration: { value: number; status: 'NORMAL' | 'WARNING' | 'CRITICAL'; trend: 'UP' | 'DOWN' | 'STABLE' };
  pressure: { value: number; status: 'NORMAL' | 'WARNING' | 'CRITICAL'; trend: 'UP' | 'DOWN' | 'STABLE' };
  humidity: { value: number; status: 'NORMAL' | 'WARNING' | 'CRITICAL'; trend: 'UP' | 'DOWN' | 'STABLE' };
  power: { value: number; status: 'NORMAL' | 'WARNING' | 'CRITICAL'; trend: 'UP' | 'DOWN' | 'STABLE' };
}

interface OperatingMetrics {
  utilizationRate: number;
  energyEfficiency: number;
  maintenanceCompliance: number;
  performanceScore: number;
  customerSatisfaction: number;
}

export default function ImmersiveEquipmentMonitor() {
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'overview' | 'detailed' | 'analytics'>('overview');
  
  // Real-time equipment data
  const equipmentData = useQuery({
    queryKey: ['/api/equipment-monitoring'],
    refetchInterval: 5000 // 5-second updates for real-time feel
  });

  // Real-time alerts
  const alertsData = useQuery({
    queryKey: ['/api/equipment-alerts'],
    refetchInterval: 10000
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'RUNNING': return 'border-green-500 bg-green-900/20 text-green-400';
      case 'IDLE': return 'border-blue-500 bg-blue-900/20 text-blue-400';
      case 'MAINTENANCE': return 'border-yellow-500 bg-yellow-900/20 text-yellow-400';
      case 'ERROR': return 'border-red-500 bg-red-900/20 text-red-400';
      case 'OFFLINE': return 'border-gray-500 bg-gray-900/20 text-gray-400';
      default: return 'border-slate-500 bg-slate-900/20 text-slate-400';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-red-500';
      case 'HIGH': return 'bg-orange-500';
      case 'MEDIUM': return 'bg-yellow-500';
      case 'LOW': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'UP': return <TrendingUp className="w-3 h-3 text-red-400" />;
      case 'DOWN': return <TrendingDown className="w-3 h-3 text-green-400" />;
      default: return <Activity className="w-3 h-3 text-blue-400" />;
    }
  };

  const getEquipmentIcon = (type: string) => {
    switch (type) {
      case 'WASHER': return <WashingMachine className="w-6 h-6" />;
      case 'DRYER': return <Flame className="w-6 h-6" />;
      case 'PRESS': return <Settings className="w-6 h-6" />;
      case 'FOLDER': return <RotateCcw className="w-6 h-6" />;
      default: return <Cpu className="w-6 h-6" />;
    }
  };

  // Mock equipment data (replace with real API data)
  const mockEquipment: EquipmentStatus[] = [
    {
      id: 'WF-001',
      name: 'Washer Front Load #1',
      type: 'WASHER',
      model: 'Dexter T-950',
      manufacturer: 'Alliance Laundry Systems',
      status: 'RUNNING',
      health: 94,
      temperature: 165,
      vibration: 2.3,
      powerConsumption: 4200,
      cycleTime: 38,
      remainingTime: 12,
      totalCycles: 15847,
      dailyCycles: 23,
      efficiency: 0.92,
      lastMaintenance: '2025-01-15',
      nextMaintenance: '2025-02-15',
      alerts: [],
      sensorData: {
        temperature: { value: 165, status: 'NORMAL', trend: 'STABLE' },
        vibration: { value: 2.3, status: 'NORMAL', trend: 'STABLE' },
        pressure: { value: 15.2, status: 'NORMAL', trend: 'STABLE' },
        humidity: { value: 45, status: 'NORMAL', trend: 'DOWN' },
        power: { value: 4200, status: 'NORMAL', trend: 'STABLE' }
      },
      operatingMetrics: {
        utilizationRate: 0.87,
        energyEfficiency: 0.92,
        maintenanceCompliance: 0.98,
        performanceScore: 0.94,
        customerSatisfaction: 4.3
      }
    },
    {
      id: 'DR-002',
      name: 'Dryer Gas #2',
      type: 'DRYER',
      model: 'Continental EH070',
      manufacturer: 'Continental Girbau',
      status: 'ERROR',
      health: 42,
      temperature: 340,
      vibration: 8.7,
      powerConsumption: 0,
      cycleTime: 0,
      remainingTime: 0,
      totalCycles: 12394,
      dailyCycles: 0,
      efficiency: 0.00,
      lastMaintenance: '2024-12-20',
      nextMaintenance: 'OVERDUE',
      alerts: [
        {
          id: 'AL-001',
          severity: 'CRITICAL',
          message: 'Heating element failure detected - immediate service required',
          timestamp: '2025-01-31T17:45:00Z',
          acknowledged: false,
          estimatedCost: 1250,
          actionRequired: 'Replace heating element assembly'
        },
        {
          id: 'AL-002',
          severity: 'HIGH',
          message: 'Excessive vibration detected - check belt alignment',
          timestamp: '2025-01-31T16:30:00Z',
          acknowledged: false,
          estimatedCost: 320,
          actionRequired: 'Inspect and adjust drive belt'
        }
      ],
      sensorData: {
        temperature: { value: 340, status: 'CRITICAL', trend: 'UP' },
        vibration: { value: 8.7, status: 'CRITICAL', trend: 'UP' },
        pressure: { value: 8.2, status: 'WARNING', trend: 'DOWN' },
        humidity: { value: 15, status: 'WARNING', trend: 'DOWN' },
        power: { value: 0, status: 'CRITICAL', trend: 'DOWN' }
      },
      operatingMetrics: {
        utilizationRate: 0.00,
        energyEfficiency: 0.00,
        maintenanceCompliance: 0.25,
        performanceScore: 0.12,
        customerSatisfaction: 2.1
      }
    },
    {
      id: 'WF-003',
      name: 'Washer Front Load #3',
      type: 'WASHER',
      model: 'Speed Queen SC60',
      manufacturer: 'Alliance Laundry Systems',
      status: 'MAINTENANCE',
      health: 78,
      temperature: 0,
      vibration: 0,
      powerConsumption: 0,
      cycleTime: 0,
      remainingTime: 0,
      totalCycles: 18632,
      dailyCycles: 0,
      efficiency: 0.00,
      lastMaintenance: '2025-01-31',
      nextMaintenance: '2025-03-01',
      alerts: [
        {
          id: 'AL-003',
          severity: 'MEDIUM',
          message: 'Scheduled preventive maintenance in progress',
          timestamp: '2025-01-31T14:00:00Z',
          acknowledged: true,
          actionRequired: 'Complete maintenance checklist'
        }
      ],
      sensorData: {
        temperature: { value: 0, status: 'NORMAL', trend: 'STABLE' },
        vibration: { value: 0, status: 'NORMAL', trend: 'STABLE' },
        pressure: { value: 0, status: 'NORMAL', trend: 'STABLE' },
        humidity: { value: 35, status: 'NORMAL', trend: 'STABLE' },
        power: { value: 0, status: 'NORMAL', trend: 'STABLE' }
      },
      operatingMetrics: {
        utilizationRate: 0.00,
        energyEfficiency: 0.85,
        maintenanceCompliance: 1.00,
        performanceScore: 0.78,
        customerSatisfaction: 4.1
      }
    }
  ];

  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  const formatPercentage = (value: number) => 
    `${(value * 100).toFixed(1)}%`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Equipment Intelligence Center</h1>
              <p className="text-slate-400">Real-time monitoring and predictive analytics</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-sm font-medium">Live Data Feed</span>
                </div>
                <div className="w-px h-4 bg-slate-600 mx-2"></div>
                <Wifi className="w-4 h-4 text-blue-400" />
                <span className="text-blue-400 text-sm">Connected</span>
              </div>
              <Badge variant="outline" className="border-blue-500 text-blue-400">
                <Activity className="w-3 h-3 mr-1" />
                AI Monitoring: Active
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Equipment Overview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Equipment Cards */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockEquipment.map((equipment) => (
                <Card 
                  key={equipment.id} 
                  className={`bg-slate-800 border-2 cursor-pointer transition-all duration-200 hover:scale-105 ${getStatusColor(equipment.status)}`}
                  onClick={() => setSelectedEquipment(equipment.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getEquipmentIcon(equipment.type)}
                        <div>
                          <CardTitle className="text-white text-lg">{equipment.name}</CardTitle>
                          <CardDescription className="text-slate-400">
                            {equipment.manufacturer} {equipment.model}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className={getStatusColor(equipment.status)}>
                        {equipment.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Health Score */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-400">Equipment Health</span>
                        <span className={`text-sm font-semibold ${
                          equipment.health >= 90 ? 'text-green-400' :
                          equipment.health >= 70 ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {equipment.health}%
                        </span>
                      </div>
                      <Progress value={equipment.health} className="h-2" />
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-orange-400" />
                        <span className="text-slate-400">Temp:</span>
                        <span className="text-white font-medium">{equipment.temperature}°F</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-blue-400" />
                        <span className="text-slate-400">Power:</span>
                        <span className="text-white font-medium">{equipment.powerConsumption}W</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-400">Vibration:</span>
                        <span className="text-white font-medium">{equipment.vibration} Hz</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-green-400" />
                        <span className="text-slate-400">Remaining:</span>
                        <span className="text-white font-medium">{equipment.remainingTime}m</span>
                      </div>
                    </div>

                    {/* Alerts */}
                    {equipment.alerts.length > 0 && (
                      <div className="pt-3 border-t border-slate-600">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="w-4 h-4 text-red-400" />
                          <span className="text-sm font-medium text-red-400">
                            {equipment.alerts.length} Active Alert{equipment.alerts.length > 1 ? 's' : ''}
                          </span>
                        </div>
                        {equipment.alerts.slice(0, 2).map((alert, index) => (
                          <div key={index} className="text-xs text-slate-300 mb-1">
                            • {alert.message}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Performance Metrics */}
                    <div className="pt-3 border-t border-slate-600">
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center">
                          <div className="text-slate-400">Efficiency</div>
                          <div className="text-white font-semibold">
                            {formatPercentage(equipment.operatingMetrics.energyEfficiency)}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-slate-400">Utilization</div>
                          <div className="text-white font-semibold">
                            {formatPercentage(equipment.operatingMetrics.utilizationRate)}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-slate-400">Cycles</div>
                          <div className="text-white font-semibold">{equipment.dailyCycles}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Real-time Alerts Sidebar */}
          <div className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  Live Alerts
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Real-time equipment monitoring alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockEquipment.flatMap(eq => eq.alerts).slice(0, 5).map((alert, index) => (
                    <div key={index} className="p-3 bg-slate-700 rounded-lg border border-slate-600">
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${getSeverityColor(alert.severity)}`}></div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                alert.severity === 'CRITICAL' ? 'border-red-500 text-red-400' :
                                alert.severity === 'HIGH' ? 'border-orange-500 text-orange-400' :
                                alert.severity === 'MEDIUM' ? 'border-yellow-500 text-yellow-400' :
                                'border-blue-500 text-blue-400'
                              }`}
                            >
                              {alert.severity}
                            </Badge>
                            {alert.estimatedCost && (
                              <span className="text-xs text-green-400 font-semibold">
                                {formatCurrency(alert.estimatedCost)}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-white mb-1">{alert.message}</p>
                          {alert.actionRequired && (
                            <p className="text-xs text-slate-400">Action: {alert.actionRequired}</p>
                          )}
                          <div className="text-xs text-slate-500 mt-2">
                            {new Date(alert.timestamp).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-blue-400" />
                  System Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Total Equipment</span>
                    <span className="text-white font-semibold">{mockEquipment.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Currently Running</span>
                    <span className="text-green-400 font-semibold">
                      {mockEquipment.filter(eq => eq.status === 'RUNNING').length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Maintenance Required</span>
                    <span className="text-red-400 font-semibold">
                      {mockEquipment.filter(eq => eq.status === 'ERROR' || eq.status === 'MAINTENANCE').length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Average Health</span>
                    <span className="text-blue-400 font-semibold">
                      {Math.round(mockEquipment.reduce((sum, eq) => sum + eq.health, 0) / mockEquipment.length)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}