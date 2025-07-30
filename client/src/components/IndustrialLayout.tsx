import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface IndustrialPanelProps {
  children: React.ReactNode;
  title?: string;
  status?: 'operational' | 'warning' | 'error' | 'maintenance';
  className?: string;
}

export function IndustrialPanel({ children, title, status, className = "" }: IndustrialPanelProps) {
  const statusColors = {
    operational: "bg-green-500",
    warning: "bg-yellow-500", 
    error: "bg-red-500",
    maintenance: "bg-blue-500"
  };

  return (
    <div className={`industrial-panel relative ${className}`}>
      {/* Rivets in corners */}
      <div className="rivet absolute top-2 left-2 w-3 h-3"></div>
      <div className="rivet absolute top-2 right-2 w-3 h-3"></div>
      <div className="rivet absolute bottom-2 left-2 w-3 h-3"></div>
      <div className="rivet absolute bottom-2 right-2 w-3 h-3"></div>
      
      {/* Status LED */}
      {status && (
        <div className={`machine-status-led absolute top-4 right-6 ${statusColors[status]}`}></div>
      )}
      
      {/* Content */}
      <div className="p-6">
        {title && (
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-mono text-lg font-bold tracking-wider text-steel-900 uppercase">
              {title}
            </h3>
            {status && (
              <Badge variant="outline" className="font-mono text-xs">
                {status.toUpperCase()}
              </Badge>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

interface IndustrialButtonProps {
  children: React.ReactNode;
  variant?: 'steel' | 'warning' | 'emergency';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export function IndustrialButton({ 
  children, 
  variant = 'steel', 
  size = 'md', 
  onClick, 
  disabled = false,
  className = ""
}: IndustrialButtonProps) {
  const variants = {
    steel: "steel-button",
    warning: "bg-gradient-to-b from-yellow-400 to-yellow-600 text-black border-yellow-700",
    emergency: "bg-gradient-to-b from-red-500 to-red-700 text-white border-red-800"
  };
  
  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base", 
    lg: "px-6 py-3 text-lg"
  };

  return (
    <button
      className={`${variants[variant]} ${sizes[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

interface MachineDisplayProps {
  machineId: string;
  status: 'online' | 'offline' | 'maintenance' | 'error';
  temperature?: number;
  pressure?: number;
  rpm?: number;
  efficiency?: number;
}

export function MachineDisplay({ 
  machineId, 
  status, 
  temperature, 
  pressure, 
  rpm, 
  efficiency 
}: MachineDisplayProps) {
  const statusConfig = {
    online: { color: 'bg-green-500', label: 'OPERATIONAL' },
    offline: { color: 'bg-gray-500', label: 'OFFLINE' },
    maintenance: { color: 'bg-yellow-500', label: 'MAINTENANCE' },
    error: { color: 'bg-red-500', label: 'ERROR' }
  };

  return (
    <IndustrialPanel title={`MACHINE ${machineId}`} status={status === 'online' ? 'operational' : status}>
      <div className="space-y-4">
        {/* Status Display */}
        <div className="flex items-center justify-between p-3 bg-black/20 rounded border border-steel-600">
          <span className="font-mono text-sm text-steel-300">STATUS:</span>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${statusConfig[status].color} machine-status-led`}></div>
            <span className="font-mono text-sm font-bold text-steel-100">
              {statusConfig[status].label}
            </span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          {temperature && (
            <div className="p-3 bg-black/10 rounded border border-steel-700">
              <div className="font-mono text-xs text-steel-400 mb-1">TEMP</div>
              <div className="font-mono text-lg font-bold text-steel-100">{temperature}°F</div>
            </div>
          )}
          
          {pressure && (
            <div className="p-3 bg-black/10 rounded border border-steel-700">
              <div className="font-mono text-xs text-steel-400 mb-1">PSI</div>
              <div className="font-mono text-lg font-bold text-steel-100">{pressure}</div>
            </div>
          )}
          
          {rpm && (
            <div className="p-3 bg-black/10 rounded border border-steel-700">
              <div className="font-mono text-xs text-steel-400 mb-1">RPM</div>
              <div className="font-mono text-lg font-bold text-steel-100">{rpm}</div>
            </div>
          )}
          
          {efficiency && (
            <div className="p-3 bg-black/10 rounded border border-steel-700">
              <div className="font-mono text-xs text-steel-400 mb-1">EFF</div>
              <div className="font-mono text-lg font-bold text-steel-100">{efficiency}%</div>
            </div>
          )}
        </div>
      </div>
    </IndustrialPanel>
  );
}

interface IndustrialHeaderProps {
  title: string;
  subtitle?: string;
  controls?: React.ReactNode;
}

export function IndustrialHeader({ title, subtitle, controls }: IndustrialHeaderProps) {
  return (
    <div className="industrial-panel mb-6">
      <div className="flex items-center justify-between p-6">
        <div>
          <h1 className="font-bold text-3xl tracking-wider text-steel-900 uppercase font-mono">
            {title}
          </h1>
          {subtitle && (
            <p className="font-mono text-steel-600 mt-1 tracking-wide">
              {subtitle}
            </p>
          )}
        </div>
        {controls && (
          <div className="flex items-center gap-4">
            {controls}
          </div>
        )}
      </div>
    </div>
  );
}

export function IndustrialGrid({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`industrial-grid min-h-screen p-6 ${className}`}>
      {children}
    </div>
  );
}