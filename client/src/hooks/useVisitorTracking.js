import { useEffect, useRef } from 'react';
import { getDatabase, ref, onValue, set, remove, get } from 'firebase/database';

export const useVisitorTracking = (onNewVisitor) => {
  const visitorIdRef = useRef(null);
  const unsubscribeRef = useRef(null);
  const updateIntervalRef = useRef(null);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    // Only initialize once per component mount
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    const initializeTracking = async () => {
      try {
        // Generate unique visitor ID
        const visitorId = `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        visitorIdRef.current = visitorId;

        const db = getDatabase();

        // Add this visitor to the database
        const visitorData = {
          id: visitorId,
          timestamp: Date.now(),
          lastSeen: Date.now(),
          userAgent: navigator.userAgent,
          path: window.location.pathname,
        };

        await set(ref(db, `visitors/${visitorId}`), visitorData);

        // Update lastSeen every 30 seconds
        updateIntervalRef.current = setInterval(async () => {
          if (visitorIdRef.current) {
            try {
              await set(ref(db, `visitors/${visitorIdRef.current}/lastSeen`), Date.now());
            } catch (error) {
              console.error('Error updating visitor lastSeen:', error);
            }
          }
        }, 30000);

        // Listen for visitor count changes (only call callback once per data change)
        const visitorsRef = ref(db, 'visitors');
        unsubscribeRef.current = onValue(visitorsRef, (snapshot) => {
          if (snapshot.exists()) {
            const visitors = snapshot.val();
            const onlineVisitors = Object.values(visitors).filter(
              (v) => Date.now() - v.lastSeen < 5 * 60 * 1000 // 5 minutes
            );
            
            // Only call callback if provided
            if (onNewVisitor) {
              onNewVisitor({
                totalCount: Object.keys(visitors).length,
                onlineCount: onlineVisitors.length,
                visitors: Object.values(visitors),
              });
            }
          }
        });

        // Cleanup on unload
        const handleUnload = async () => {
          if (visitorIdRef.current) {
            try {
              await remove(ref(db, `visitors/${visitorIdRef.current}`));
            } catch (error) {
              console.error('Error removing visitor:', error);
            }
          }
        };

        window.addEventListener('beforeunload', handleUnload);

        // Return cleanup function
        return () => {
          window.removeEventListener('beforeunload', handleUnload);
          if (updateIntervalRef.current) {
            clearInterval(updateIntervalRef.current);
          }
          if (unsubscribeRef.current) {
            unsubscribeRef.current();
          }
        };
      } catch (error) {
        console.error('Error initializing visitor tracking:', error);
      }
    };

    const cleanup = initializeTracking();

    return () => {
      if (cleanup && typeof cleanup === 'function') {
        cleanup();
      }
    };
  }, []); // Empty dependency array - only run once on mount

  return visitorIdRef.current;
};
