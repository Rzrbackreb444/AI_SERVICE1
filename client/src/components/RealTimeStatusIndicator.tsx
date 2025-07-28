import React from 'react';
import { Wifi, WifiOff, Clock } from 'lucide-react';
import { useRealTimeData } from '@/hooks/useRealTimeData';

const RealTimeStatusIndicator: React.FC = () => {
  const { isConnected, lastUpdate, isLoading } = useRealTimeData();

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      {isLoading ? (
        <div className="flex items-center gap-2 text-yellow-600">
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
          <span>Connecting...</span>
        </div>
      ) : isConnected ? (
        <div className="flex items-center gap-2 text-green-600">
          <Wifi className="w-4 h-4" />
          <span>Live</span>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-red-600">
          <WifiOff className="w-4 h-4" />
          <span>Offline</span>
        </div>
      )}
      
      <div className="flex items-center gap-1 text-gray-500">
        <Clock className="w-3 h-3" />
        <span>{getTimeAgo(lastUpdate)}</span>
      </div>
    </div>
  );
};

export default RealTimeStatusIndicator;