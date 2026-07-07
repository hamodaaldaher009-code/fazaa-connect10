import { useEffect, useState } from "react";
import { ref, set, onValue, remove, push, update } from "firebase/database";
import { realtimeDb } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";

export interface Visitor {
  id: string;
  userId: string;
  timestamp: number;
  lastSeen: number;
  isOnline: boolean;
  userAgent: string;
  location?: string;
}

export function useVisitorTracking() {
  const { user } = useAuth() as any;
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [visitorCount, setVisitorCount] = useState(0);
  const [currentVisitorId, setCurrentVisitorId] = useState<string | null>(null);

  useEffect(() => {
    if (!realtimeDb) return;

    // Generate a unique visitor ID
    const visitorId = `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setCurrentVisitorId(visitorId);

    const visitorRef = ref(realtimeDb, `visitors/${visitorId}`);
    const visitorsRef = ref(realtimeDb, "visitors");

    // Create visitor record
    const visitorData = {
      userId: user?.uid || "anonymous",
      timestamp: Date.now(),
      lastSeen: Date.now(),
      isOnline: true,
      userAgent: navigator.userAgent,
    };

    set(visitorRef, visitorData);

    // Update lastSeen every 30 seconds
    const heartbeatInterval = setInterval(() => {
      update(visitorRef, { lastSeen: Date.now() });
    }, 30000);

    // Listen to all visitors
    const unsubscribe = onValue(visitorsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const visitorList: Visitor[] = [];
        const now = Date.now();
        const OFFLINE_THRESHOLD = 60000; // 1 minute

        Object.entries(data).forEach(([key, value]: [string, any]) => {
          const isOnline = now - value.lastSeen < OFFLINE_THRESHOLD;
          visitorList.push({
            id: key,
            userId: value.userId,
            timestamp: value.timestamp,
            lastSeen: value.lastSeen,
            isOnline,
            userAgent: value.userAgent,
            location: value.location,
          });
        });

        setVisitors(visitorList);
        setVisitorCount(visitorList.length);
      }
    });

    // Cleanup on unmount
    return () => {
      clearInterval(heartbeatInterval);
      unsubscribe();
      remove(visitorRef);
    };
  }, [user]);

  return { visitors, visitorCount, currentVisitorId };
}
