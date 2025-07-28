import React from 'react';
import { useRealTimeData } from '@/hooks/useRealTimeData';
import LoadingSpinner from './LoadingSpinner';
import RealTimeStatusIndicator from './RealTimeStatusIndicator';
import { Activity, AlertTriangle, CheckCircle } from 'lucide-react';

const RealTimeEquipmentStatus: React.FC = () => {
  const { data, isLoading, error, isConnected } = useRealTimeData();

  if (isLoading) {
    return <LoadingSpinner message="Connecting to equipment sensors..." />;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center gap-2 text-red-700">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-medium">Equipment monitoring offline</span>
        </div>
        <p className="text-red-600 text-sm mt-1">
          Unable to connect to real-time sensors. Please check connection.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Live Equipment Status</h3>
        <RealTimeStatusIndicator />
      </div>
      
      {data ? (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="font-medium text-gray-900">
              {data.status === 'live' ? 'Real-time monitoring active' : 'Data processing'}
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-sm text-gray-600">Data Source</div>
                <div className="font-medium text-gray-900">{data.dataSource}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <div className="text-sm text-gray-600">Engine Status</div>
                <div className="font-medium text-gray-900">{data.analysis?.engine || 'Active'}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-yellow-100 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Last Update</div>
                <div className="font-medium text-gray-900">
                  {new Date(data.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>
          
          {data.analysis?.message && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-800 text-sm">{data.analysis.message}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
          <p className="text-gray-600">No equipment data available</p>
        </div>
      )}
    </div>
  );
};

export default RealTimeEquipmentStatus;