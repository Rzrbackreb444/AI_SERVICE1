import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Thermometer,
  Zap,
  Droplets,
  Gauge,
  Settings,
  Wrench,
  Clock,
  TrendingUp,
  TrendingDown
} from "lucide-react";
import { IndustrialPanel, IndustrialHeader, IndustrialGrid, MachineDisplay } from "@/components/IndustrialLayout";

interface EquipmentData {
  id: string;
  name: string;
  type: 'washer' | 'dryer' | 'folder';
  status: 'operational' | 'maintenance' | 'warning' | 'critical' | 'offline';
  efficiency: number;
  temperature: number;
  pressure: number;
  rpm: number;
  cyclesCompleted: number;
  hoursRunning: number;
  lastMaintenance: string;
  nextMaintenance: string;
  alerts: string[];
  energyUsage: number;
  waterUsage: number;
  estimatedLifeRemaining: number;
}

export default function EquipmentMonitor() {
  const [equipment, setEquipment] = useState<EquipmentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMachine, setSelectedMachine] = useState<string | null>(null);

  useEffect(() => {
    const loadEquipmentData = async () => {
      // Simulate real equipment monitoring data
      const equipmentData: EquipmentData[] = [
        {
          id: "WSH-001",
          name: "Commercial Washer #1",
          type: "washer",
          status: "operational",
          efficiency: 94.2,
          temperature: 145,
          pressure: 42,
          rpm: 1200,
          cyclesCompleted: 1847,
          hoursRunning: 2340,
          lastMaintenance: "2025-01-15",
          nextMaintenance: "2025-02-15",
          alerts: [],
          energyUsage: 85.4,
          waterUsage: 312.7,
          estimatedLifeRemaining: 87
        },
        {
          id: "WSH-002", 
          name: "Commercial Washer #2",
          type: "washer",
          status: "warning",
          efficiency: 78.9,
          temperature: 142,
          pressure: 38,
          rpm: 1150,
          cyclesCompleted: 2156,
          hoursRunning: 2890,
          lastMaintenance: "2024-12-20",
          nextMaintenance: "2025-01-20",
          alerts: ["Drain pump efficiency below 80%", "Temperature fluctuation detected"],
          energyUsage: 92.1,
          waterUsage: 345.2,
          estimatedLifeRemaining: 72
        },
        {
          id: "DRY-001",
          name: "Commercial Dryer #1", 
          type: "dryer",
          status: "operational",
          efficiency: 96.8,
          temperature: 165,
          pressure: 0,
          rpm: 45,
          cyclesCompleted: 1923,
          hoursRunning: 2120,
          lastMaintenance: "2025-01-10",
          nextMaintenance: "2025-02-10",
          alerts: [],
          energyUsage: 78.9,
          waterUsage: 0,
          estimatedLifeRemaining: 91
        },
        {
          id: "DRY-002",
          name: "Commercial Dryer #2",
          type: "dryer", 
          status: "critical",
          efficiency: 67.3,
          temperature: 158,
          pressure: 0,
          rpm: 42,
          cyclesCompleted: 2687,
          hoursRunning: 3420,
          lastMaintenance: "2024-11-15",
          nextMaintenance: "2024-12-15",
          alerts: ["Heating element degraded", "Lint filter clogged", "Belt tension low"],
          energyUsage: 105.7,
          waterUsage: 0,
          estimatedLifeRemaining: 43
        }
      ];

      setEquipment(equipmentData);
      setLoading(false);
    };

    loadEquipmentData();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100';
      case 'maintenance': return 'text-blue-600 bg-blue-100';
      case 'offline': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'critical': return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'maintenance': return <Wrench className="h-5 w-5 text-blue-600" />;
      case 'offline': return <Activity className="h-5 w-5 text-gray-600" />;
      default: return <Activity className="h-5 w-5 text-gray-600" />;
    }
  };

  if (loading) {
    return (
      <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
        <IndustrialHeader 
          title="EQUIPMENT MONITORING SYSTEM"
          subtitle="LOADING MACHINE DATA..."
          controls={<Badge className="bg-orange-500 text-white font-mono animate-pulse">INITIALIZING</Badge>}
        />
      </IndustrialGrid>
    );
  }

  const operationalCount = equipment.filter(e => e.status === 'operational').length;
  const totalCount = equipment.length;
  const alertCount = equipment.reduce((sum, e) => sum + e.alerts.length, 0);
  const avgEfficiency = equipment.reduce((sum, e) => sum + e.efficiency, 0) / equipment.length;

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      <IndustrialHeader 
        title="EQUIPMENT MONITORING SYSTEM"
        subtitle="REAL-TIME MACHINE INTELLIGENCE"
        controls={
          <div className="flex items-center gap-4">
            <Badge className="bg-green-500 text-white font-mono">
              {operationalCount}/{totalCount} OPERATIONAL
            </Badge>
            {alertCount > 0 && (
              <Badge className="bg-red-500 text-white font-mono animate-pulse">
                {alertCount} ALERTS
              </Badge>
            )}
            <Badge className="bg-blue-500 text-white font-mono">
              {avgEfficiency.toFixed(1)}% AVG EFFICIENCY
            </Badge>
          </div>
        }
      />

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="border-steel-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-mono font-bold text-steel-900">{operationalCount}</div>
                <div className="text-sm text-steel-600">Machines Online</div>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-steel-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-mono font-bold text-steel-900">{alertCount}</div>
                <div className="text-sm text-steel-600">Active Alerts</div>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-steel-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-mono font-bold text-steel-900">{avgEfficiency.toFixed(1)}%</div>
                <div className="text-sm text-steel-600">Avg Efficiency</div>
              </div>
              <Gauge className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-steel-300">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-mono font-bold text-steel-900">
                  {equipment.reduce((sum, e) => sum + e.energyUsage, 0).toFixed(0)}
                </div>
                <div className="text-sm text-steel-600">kWh Total Usage</div>
              </div>
              <Zap className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {equipment.map((machine) => (
          <Card key={machine.id} className="border-steel-300 bg-gradient-to-br from-slate-50 to-slate-100">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="font-mono text-steel-900">{machine.name}</CardTitle>
                <div className="flex items-center gap-2">
                  {getStatusIcon(machine.status)}
                  <Badge className={`font-mono ${getStatusColor(machine.status)}`}>
                    {machine.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Efficiency Progress */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-mono text-steel-700">EFFICIENCY</span>
                  <span className="text-sm font-mono font-bold text-steel-900">{machine.efficiency}%</span>
                </div>
                <Progress 
                  value={machine.efficiency} 
                  className={`h-2 ${machine.efficiency > 90 ? 'bg-green-200' : machine.efficiency > 75 ? 'bg-yellow-200' : 'bg-red-200'}`}
                />
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="text-center p-2 bg-slate-200 rounded">
                  <Thermometer className="h-4 w-4 mx-auto mb-1 text-red-600" />
                  <div className="text-xs font-mono text-steel-600">TEMP</div>
                  <div className="text-sm font-mono font-bold text-steel-900">{machine.temperature}°F</div>
                </div>
                
                {machine.type === 'washer' && (
                  <div className="text-center p-2 bg-slate-200 rounded">
                    <Gauge className="h-4 w-4 mx-auto mb-1 text-blue-600" />
                    <div className="text-xs font-mono text-steel-600">PSI</div>
                    <div className="text-sm font-mono font-bold text-steel-900">{machine.pressure}</div>
                  </div>
                )}

                <div className="text-center p-2 bg-slate-200 rounded">
                  <Activity className="h-4 w-4 mx-auto mb-1 text-purple-600" />
                  <div className="text-xs font-mono text-steel-600">RPM</div>
                  <div className="text-sm font-mono font-bold text-steel-900">{machine.rpm}</div>
                </div>

                <div className="text-center p-2 bg-slate-200 rounded">
                  <Zap className="h-4 w-4 mx-auto mb-1 text-yellow-600" />
                  <div className="text-xs font-mono text-steel-600">kWh</div>
                  <div className="text-sm font-mono font-bold text-steel-900">{machine.energyUsage}</div>
                </div>
              </div>

              {/* Alerts */}
              {machine.alerts.length > 0 && (
                <div className="space-y-2">
                  <div className="text-sm font-mono font-bold text-red-700">ACTIVE ALERTS:</div>
                  {machine.alerts.map((alert, index) => (
                    <div key={index} className="flex items-start gap-2 p-2 bg-red-50 border border-red-200 rounded">
                      <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-red-800">{alert}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Settings className="h-4 w-4 mr-1" />
                  CONFIGURE
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <Wrench className="h-4 w-4 mr-1" />
                  DIAGNOSE
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Maintenance Schedule */}
      <IndustrialPanel title="MAINTENANCE SCHEDULE" status="operational" className="mt-6">
        <div className="space-y-3">
          {equipment.map((machine) => (
            <div key={machine.id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${machine.status === 'operational' ? 'bg-green-500' : machine.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                <div>
                  <div className="font-mono font-bold text-steel-900">{machine.name}</div>
                  <div className="text-sm text-steel-600">Last: {machine.lastMaintenance} | Next: {machine.nextMaintenance}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono text-steel-700">Life Remaining</div>
                <div className="text-lg font-mono font-bold text-steel-900">{machine.estimatedLifeRemaining}%</div>
              </div>
            </div>
          ))}
        </div>
      </IndustrialPanel>

    </IndustrialGrid>
  );
}