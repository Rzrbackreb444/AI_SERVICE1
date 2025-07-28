import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

interface EquipmentData {
  status: string;
  analysis: any;
  timestamp: string;
  dataSource: string;
}

export const useRealTimeData = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['/api/equipment/status'],
    refetchInterval: 30000, // Refetch every 30 seconds
    retry: 3
  });

  useEffect(() => {
    if (error) {
      setIsConnected(false);
    } else if (data) {
      setIsConnected(true);
      setLastUpdate(new Date());
    }
  }, [data, error]);

  useEffect(() => {
    // Check connection status every 60 seconds
    const interval = setInterval(() => {
      const timeSinceUpdate = Date.now() - lastUpdate.getTime();
      if (timeSinceUpdate > 90000) { // 90 seconds without update
        setIsConnected(false);
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [lastUpdate]);

  return {
    data: data as EquipmentData | undefined,
    isLoading,
    error,
    isConnected,
    lastUpdate,
    refetch
  };
};

export default useRealTimeData;