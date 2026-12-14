import { useEffect, useState } from 'react';
import { BusinessStatus, getBusinessStatus } from '../utils/hours';

export function useBusinessStatus(): BusinessStatus {
  const [status, setStatus] = useState<BusinessStatus>(() => getBusinessStatus());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setStatus(getBusinessStatus());
    }, 30_000);

    return () => window.clearInterval(intervalId);
  }, []);

  return status;
}
