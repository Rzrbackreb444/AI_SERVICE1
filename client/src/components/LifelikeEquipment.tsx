import { useState, useEffect } from 'react';
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  Thermometer,
  Gauge,
  Droplets,
  Power,
  Wifi,
  AlertTriangle,
  CheckCircle,
  Activity,
  Zap
} from 'lucide-react';

interface Equipment {
  modelId: string;
  modelInfo: {
    capacity: string;
    type: 'washer' | 'dryer';
    series: string;
  };
  status: {
    current: 'optimal' | 'good' | 'warning' | 'critical';
    health: number;
    runtime: number;
    temperature: number;
    vibration: number;
  };
  ai: {
    priority: 'low' | 'medium' | 'high';
    confidence: number;
    aiAnalysis: string;
  };
  location: string;
  sensors?: {
    waterPressure?: number;
    powerConsumption?: number;
    cycleProgress?: number;
  };
}

interface LifelikeEquipmentProps {
  equipment: Equipment;
  onSelect: (id: string) => void;
}

export default function LifelikeEquipment({ equipment, onSelect }: LifelikeEquipmentProps) {
  const [animationFrame, setAnimationFrame] = useState(0);
  const [isRunning, setIsRunning] = useState(equipment.status.current === 'optimal');
  
  useEffect(() => {
    if (!isRunning) return;
    
    const interval = setInterval(() => {
      setAnimationFrame(prev => (prev + 1) % 360);
    }, 100);
    
    return () => clearInterval(interval);
  }, [isRunning]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return '#10b981'; // green-500
      case 'good': return '#34d399'; // green-400
      case 'warning': return '#f59e0b'; // yellow-500
      case 'critical': return '#ef4444'; // red-500
      default: return '#6b7280'; // gray-500
    }
  };

  const getStatusGlow = (status: string) => {
    const color = getStatusColor(status);
    return {
      boxShadow: `0 20px 25px -5px ${color}30, 0 10px 10px -5px ${color}20`,
    };
  };

  const isWasher = equipment.modelInfo.type === 'washer';
  const statusColor = getStatusColor(equipment.status.current);

  return (
    <div 
      className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-500 cursor-pointer group"
      style={getStatusGlow(equipment.status.current)}
      onClick={() => onSelect(equipment.modelId)}
    >
      {/* Status Indicator */}
      <div className="absolute top-4 right-4 flex items-center space-x-2">
        <div 
          className="w-4 h-4 rounded-full animate-pulse"
          style={{ backgroundColor: statusColor }}
        ></div>
        <Badge className="bg-slate-700/80 text-cyan-400 border-cyan-500/30 font-mono text-xs">
          LIVE
        </Badge>
      </div>

      {/* Equipment 3D Visualization */}
      <div className="relative mb-8 flex justify-center">
        <div className="relative transform group-hover:scale-105 transition-transform duration-500">
          {isWasher ? (
            // Ultra-realistic Washer
            <div className="relative w-64 h-64">
              {/* Main Unit Body - Premium Stainless Steel Effect */}
              <div 
                className="absolute inset-0 rounded-3xl border-4 border-gray-400 shadow-2xl"
                style={{
                  background: `linear-gradient(145deg, 
                    #f8fafc 0%, 
                    #e2e8f0 25%, 
                    #cbd5e1 50%, 
                    #94a3b8 75%, 
                    #64748b 100%)`,
                  boxShadow: `
                    inset 0 2px 4px rgba(255,255,255,0.5),
                    inset 0 -2px 4px rgba(0,0,0,0.1),
                    0 8px 32px rgba(0,0,0,0.3)
                  `
                }}
              >
                {/* Top Control Panel */}
                <div 
                  className="absolute top-3 left-3 right-3 h-12 rounded-xl border-2 border-slate-600"
                  style={{
                    background: 'linear-gradient(145deg, #1e293b, #334155)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)'
                  }}
                >
                  <div className="flex items-center justify-between h-full px-4">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-3 h-3 rounded-full animate-pulse"
                        style={{ backgroundColor: statusColor }}
                      ></div>
                      <div className="text-xs text-gray-300 font-mono font-bold">
                        {equipment.modelId.slice(-6)}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-150"></div>
                      <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-300"></div>
                    </div>
                  </div>
                </div>

                {/* Main Door */}
                <div 
                  className="absolute top-20 left-6 right-6 bottom-16 rounded-2xl border-3 border-gray-600"
                  style={{
                    background: 'linear-gradient(145deg, #374151, #1f2937)',
                    boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.4)'
                  }}
                >
                  {/* Door Window */}
                  <div 
                    className="absolute top-6 left-6 right-6 h-32 rounded-xl border-2 border-gray-500 overflow-hidden"
                    style={{
                      background: 'linear-gradient(145deg, #1e3a8a, #1e40af)',
                      boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.6)'
                    }}
                  >
                    {/* Water Level Animation */}
                    {equipment.sensors?.cycleProgress && equipment.sensors.cycleProgress > 0 && (
                      <div 
                        className="absolute bottom-0 left-0 right-0 transition-all duration-1000"
                        style={{
                          height: `${Math.min(equipment.sensors.cycleProgress * 0.8, 100)}%`,
                          background: `linear-gradient(to top, 
                            rgba(59, 130, 246, 0.8), 
                            rgba(99, 179, 237, 0.6), 
                            rgba(147, 197, 253, 0.4))`
                        }}
                      >
                        {/* Water Movement Effect */}
                        <div 
                          className="absolute inset-0 opacity-40"
                          style={{
                            background: `linear-gradient(${animationFrame}deg, 
                              transparent 45%, 
                              rgba(255,255,255,0.3) 50%, 
                              transparent 55%)`
                          }}
                        ></div>
                      </div>
                    )}
                    
                    {/* Drum/Agitator Center */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div 
                        className="w-16 h-4 bg-gray-600 rounded-full shadow-lg border border-gray-500"
                        style={{
                          transform: `rotate(${animationFrame * 2}deg)`,
                          transition: 'transform 0.1s linear'
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/30 to-cyan-500/30 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  </div>

                  {/* Door Handle */}
                  <div 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-12 rounded-full border border-gray-500"
                    style={{
                      background: 'linear-gradient(90deg, #9ca3af, #6b7280, #4b5563)',
                      boxShadow: '2px 0 4px rgba(0,0,0,0.3)'
                    }}
                  ></div>
                </div>

                {/* Bottom Base */}
                <div 
                  className="absolute bottom-3 left-3 right-3 h-8 rounded-lg border border-gray-500"
                  style={{
                    background: 'linear-gradient(145deg, #6b7280, #4b5563)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)'
                  }}
                >
                  <div className="flex items-center justify-center h-full">
                    <span className="text-sm text-gray-200 font-bold font-mono">
                      {equipment.modelInfo.capacity}
                    </span>
                  </div>
                </div>
              </div>

              {/* Performance Readouts */}
              <div className="absolute -right-8 top-8 space-y-3">
                <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg p-3 border border-cyan-500/40 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Thermometer className="w-4 h-4 text-orange-400" />
                    <span className="text-sm text-white font-mono font-bold">
                      {equipment.status.temperature}°F
                    </span>
                  </div>
                </div>
                <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg p-3 border border-cyan-500/40 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Gauge className="w-4 h-4 text-blue-400" />
                    <span className="text-sm text-white font-mono font-bold">
                      {equipment.status.vibration} mm/s
                    </span>
                  </div>
                </div>
                {equipment.sensors?.waterPressure && (
                  <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg p-3 border border-cyan-500/40 shadow-lg">
                    <div className="flex items-center space-x-2">
                      <Droplets className="w-4 h-4 text-cyan-400" />
                      <span className="text-sm text-white font-mono font-bold">
                        {equipment.sensors.waterPressure} PSI
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            // Ultra-realistic Dryer
            <div className="relative w-64 h-64">
              {/* Main Unit Body - Slightly Different Finish */}
              <div 
                className="absolute inset-0 rounded-3xl border-4 border-gray-400 shadow-2xl"
                style={{
                  background: `linear-gradient(145deg, 
                    #f1f5f9 0%, 
                    #e2e8f0 25%, 
                    #cbd5e1 50%, 
                    #94a3b8 75%, 
                    #64748b 100%)`,
                  boxShadow: `
                    inset 0 2px 4px rgba(255,255,255,0.5),
                    inset 0 -2px 4px rgba(0,0,0,0.1),
                    0 8px 32px rgba(0,0,0,0.3)
                  `
                }}
              >
                {/* Top Control Panel */}
                <div 
                  className="absolute top-3 left-3 right-3 h-12 rounded-xl border-2 border-slate-600"
                  style={{
                    background: 'linear-gradient(145deg, #1e293b, #334155)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)'
                  }}
                >
                  <div className="flex items-center justify-between h-full px-4">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-3 h-3 rounded-full animate-pulse"
                        style={{ backgroundColor: statusColor }}
                      ></div>
                      <div className="text-xs text-gray-300 font-mono font-bold">
                        {equipment.modelId.slice(-6)}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse delay-150"></div>
                      <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-300"></div>
                    </div>
                  </div>
                </div>

                {/* Main Door */}
                <div 
                  className="absolute top-20 left-6 right-6 bottom-16 rounded-2xl border-3 border-gray-600"
                  style={{
                    background: 'linear-gradient(145deg, #374151, #1f2937)',
                    boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.4)'
                  }}
                >
                  {/* Door Window */}
                  <div 
                    className="absolute top-6 left-6 right-6 h-32 rounded-xl border-2 border-gray-500 overflow-hidden"
                    style={{
                      background: 'linear-gradient(145deg, #111827, #1f2937)',
                      boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.8)'
                    }}
                  >
                    {/* Heat Visualization */}
                    {equipment.status.current === 'optimal' && (
                      <div 
                        className="absolute inset-0 opacity-60"
                        style={{
                          background: `radial-gradient(circle at center, 
                            rgba(251, 146, 60, 0.3) 0%, 
                            rgba(245, 101, 101, 0.2) 40%, 
                            transparent 70%)`
                        }}
                      >
                        <div 
                          className="absolute inset-0 animate-pulse"
                          style={{
                            background: `linear-gradient(${animationFrame}deg, 
                              transparent 40%, 
                              rgba(251, 146, 60, 0.2) 50%, 
                              transparent 60%)`
                          }}
                        ></div>
                      </div>
                    )}
                    
                    {/* Rotating Drum */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div 
                        className="relative w-20 h-20"
                        style={{
                          transform: `rotate(${animationFrame}deg)`,
                          transition: 'transform 0.1s linear'
                        }}
                      >
                        {/* Drum Fins */}
                        <div className="absolute top-0 left-1/2 w-1 h-20 bg-gray-600 rounded-full transform -translate-x-1/2 shadow-lg"></div>
                        <div className="absolute top-1/2 left-0 w-20 h-1 bg-gray-600 rounded-full transform -translate-y-1/2 shadow-lg"></div>
                        <div className="absolute top-1/2 left-1/2 w-16 h-1 bg-gray-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 rotate-45 shadow-md"></div>
                        <div className="absolute top-1/2 left-1/2 w-16 h-1 bg-gray-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 -rotate-45 shadow-md"></div>
                        
                        {/* Center Hub */}
                        <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-gray-700 rounded-full transform -translate-x-1/2 -translate-y-1/2 border border-gray-500 shadow-inner"></div>
                      </div>
                    </div>
                  </div>

                  {/* Door Handle */}
                  <div 
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-12 rounded-full border border-gray-500"
                    style={{
                      background: 'linear-gradient(90deg, #9ca3af, #6b7280, #4b5563)',
                      boxShadow: '2px 0 4px rgba(0,0,0,0.3)'
                    }}
                  ></div>
                </div>

                {/* Lint Filter Compartment */}
                <div 
                  className="absolute bottom-3 left-3 right-3 h-8 rounded-lg border border-gray-500"
                  style={{
                    background: 'linear-gradient(145deg, #6b7280, #4b5563)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)'
                  }}
                >
                  <div className="absolute left-2 top-1 bottom-1 w-12 bg-gray-400 rounded border border-gray-600"></div>
                  <div className="flex items-center justify-center h-full ml-16">
                    <span className="text-sm text-gray-200 font-bold font-mono">
                      {equipment.modelInfo.capacity}
                    </span>
                  </div>
                </div>
              </div>

              {/* Performance Readouts */}
              <div className="absolute -right-8 top-8 space-y-3">
                <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg p-3 border border-cyan-500/40 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Thermometer className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-white font-mono font-bold">
                      {equipment.status.temperature}°F
                    </span>
                  </div>
                </div>
                <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg p-3 border border-cyan-500/40 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Gauge className="w-4 h-4 text-blue-400" />
                    <span className="text-sm text-white font-mono font-bold">
                      {equipment.status.vibration} mm/s
                    </span>
                  </div>
                </div>
                {equipment.sensors?.powerConsumption && (
                  <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg p-3 border border-cyan-500/40 shadow-lg">
                    <div className="flex items-center space-x-2">
                      <Power className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm text-white font-mono font-bold">
                        {equipment.sensors.powerConsumption}kW
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Equipment Details */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white font-mono">{equipment.modelId}</h3>
            <p className="text-sm text-gray-400">{equipment.modelInfo.series} • {equipment.location}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white font-mono">{equipment.status.health}%</div>
            <div className="text-xs text-gray-400">Health Score</div>
          </div>
        </div>

        {/* Health Progress Bar */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Equipment Health</span>
            <span className="text-white font-mono font-bold">{equipment.status.health}%</span>
          </div>
          <div className="relative h-4 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full rounded-full transition-all duration-1000"
              style={{
                width: `${equipment.status.health}%`,
                background: `linear-gradient(90deg, ${statusColor}, ${statusColor}CC)`
              }}
            ></div>
          </div>
        </div>

        {/* Cycle Progress */}
        {equipment.sensors?.cycleProgress && equipment.sensors.cycleProgress > 0 && (
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Cycle Progress</span>
              <span className="text-white font-mono font-bold">{equipment.sensors.cycleProgress}%</span>
            </div>
            <div className="relative h-3 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${equipment.sensors.cycleProgress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* AI Analysis Panel */}
        <div className="bg-slate-700/60 backdrop-blur-sm rounded-xl p-4 border border-cyan-500/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-bold text-white">AI Analysis</span>
            </div>
            <Badge 
              className={`text-xs ${
                equipment.ai.priority === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' : 
                equipment.ai.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : 
                'bg-green-500/20 text-green-400 border-green-500/30'
              }`}
            >
              {equipment.ai.priority.toUpperCase()} • {equipment.ai.confidence}%
            </Badge>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            {equipment.ai.aiAnalysis || "Equipment operating within normal parameters. Continuous monitoring active."}
          </p>
        </div>

        {/* Connectivity & Status */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <Wifi className="w-4 h-4 text-green-400" />
            <span className="text-gray-400">Real-time Connected</span>
          </div>
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-gray-400 font-mono">
              Updated: {new Date().toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}