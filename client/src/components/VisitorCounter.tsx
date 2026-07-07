import React from "react";
import { useVisitorTracking } from "@/hooks/useVisitorTracking";
import { Users, Zap } from "lucide-react";

export function VisitorCounter() {
  const { visitors, visitorCount } = useVisitorTracking();
  const onlineVisitors = visitors.filter((v) => v.isOnline).length;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {/* Main Counter Card */}
      <div className="bg-white rounded-lg shadow-lg border border-amber-200 p-4 max-w-xs">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <Users className="w-6 h-6 text-amber-600" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse"></span>
          </div>
          <div>
            <p className="text-sm text-gray-600">الزوار النشطون</p>
            <p className="text-2xl font-bold text-amber-600">{onlineVisitors}</p>
          </div>
        </div>

        {/* Total Visitors */}
        <div className="border-t border-gray-200 pt-3">
          <p className="text-xs text-gray-500 mb-2">إجمالي الزوار: {visitorCount}</p>
        </div>

        {/* Online Indicators */}
        <div className="mt-3 space-y-1 max-h-32 overflow-y-auto">
          {visitors.slice(0, 5).map((visitor) => (
            <div
              key={visitor.id}
              className="flex items-center gap-2 text-xs p-2 bg-gray-50 rounded"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  visitor.isOnline ? "bg-green-500 animate-pulse" : "bg-gray-300"
                }`}
              ></span>
              <span className="text-gray-600 truncate">
                {visitor.userId === "anonymous" ? "زائر" : "مستخدم"}
              </span>
              {visitor.isOnline && (
                <Zap className="w-3 h-3 text-green-500 ml-auto" />
              )}
            </div>
          ))}
          {visitors.length > 5 && (
            <p className="text-xs text-gray-500 p-2 text-center">
              +{visitors.length - 5} زوار آخرون
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
