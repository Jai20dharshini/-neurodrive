import { useEffect, useState } from 'react';

// Mock hook for simulating real-time telemetry
export const useWebSocket = () => {
  const [data, setData] = useState<number>(30);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate minor stress fluctuations
      setData(prev => Math.max(20, Math.min(80, prev + (Math.random() * 10 - 5))));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return data;
};