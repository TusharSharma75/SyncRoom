import { useEffect, useRef } from 'react';
import { socketService } from '@/services/socket';

export const useSocket = () => {
  const socketRef = useRef(socketService);

  useEffect(() => {
    socketRef.current.connect();

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  return socketRef.current;
};

export default useSocket;
