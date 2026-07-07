import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useVisitorTracking } from "@/hooks/useVisitorTracking";
import { Users, TrendingUp, Eye, Clock, LogOut } from "lucide-react";
import { Link } from "wouter";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

export default function AdminDashboard() {
  const { visitors, visitorCount } = useVisitorTracking();
  const [isAdmin, setIsAdmin] = useState(false);
  const onlineVisitors = visitors.filter((v) => v.isOnline).length;

  useEffect(() => {
    // Check if user is admin (you can implement proper admin check here)
    const adminCheck = localStorage.getItem("isAdmin");
    setIsAdmin(adminCheck === "true");
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/login";
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center px-4">
        <Card className="p-8 max-w-md text-center border-red-200">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-6">You don't have permission to access this page.</p>
          <Link href="/">
            <Button className="w-full bg-amber-500 hover:bg-amber-600">
              Return to Home
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              A
            </div>
            <h1 className="text-xl font-bold text-white">Admin Dashboard</h1>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="text-red-400 border-red-400 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Visitors */}
          <Card className="p-6 bg-slate-700 border-slate-600">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Total Visitors</p>
                <p className="text-4xl font-bold text-white">{visitorCount}</p>
              </div>
              <Users className="w-10 h-10 text-blue-400" />
            </div>
          </Card>

          {/* Online Now */}
          <Card className="p-6 bg-slate-700 border-slate-600">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Online Now</p>
                <p className="text-4xl font-bold text-green-400">{onlineVisitors}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-400" />
            </div>
          </Card>

          {/* Engagement Rate */}
          <Card className="p-6 bg-slate-700 border-slate-600">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Engagement Rate</p>
                <p className="text-4xl font-bold text-purple-400">
                  {visitorCount > 0 ? Math.round((onlineVisitors / visitorCount) * 100) : 0}%
                </p>
              </div>
              <Eye className="w-10 h-10 text-purple-400" />
            </div>
          </Card>
        </div>

        {/* Visitors List */}
        <Card className="p-6 bg-slate-700 border-slate-600">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Active Visitors
          </h2>

          {visitors.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No visitors at the moment</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-600">
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">User ID</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Visit Time</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Last Seen</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-semibold">Device</th>
                  </tr>
                </thead>
                <tbody>
                  {visitors.map((visitor) => (
                    <tr
                      key={visitor.id}
                      className="border-b border-slate-600 hover:bg-slate-600/50 transition"
                    >
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                            visitor.isOnline
                              ? "bg-green-500/20 text-green-300"
                              : "bg-gray-500/20 text-gray-300"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              visitor.isOnline ? "bg-green-500" : "bg-gray-500"
                            }`}
                          ></span>
                          {visitor.isOnline ? "Online" : "Offline"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-300">
                        {visitor.userId === "anonymous" ? "Anonymous" : visitor.userId.substring(0, 8)}
                      </td>
                      <td className="py-3 px-4 text-slate-300">
                        <div className="flex items-center gap-1 text-sm">
                          <Clock className="w-4 h-4" />
                          {new Date(visitor.timestamp).toLocaleTimeString()}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-300 text-sm">
                        {Math.round((Date.now() - visitor.lastSeen) / 1000)}s ago
                      </td>
                      <td className="py-3 px-4 text-slate-300 text-sm truncate max-w-xs">
                        {visitor.userAgent.substring(0, 40)}...
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* Visitor Timeline */}
        <Card className="p-6 bg-slate-700 border-slate-600 mt-8">
          <h2 className="text-xl font-bold text-white mb-6">Visitor Timeline</h2>
          <div className="space-y-4">
            {visitors.slice(0, 10).map((visitor, index) => (
              <div key={visitor.id} className="flex items-start gap-4 pb-4 border-b border-slate-600 last:border-0">
                <div className="flex-shrink-0">
                  <div
                    className={`w-3 h-3 rounded-full mt-2 ${
                      visitor.isOnline ? "bg-green-500" : "bg-gray-500"
                    }`}
                  ></div>
                </div>
                <div className="flex-grow">
                  <p className="text-white font-medium">
                    {visitor.userId === "anonymous" ? "Anonymous Visitor" : "User"}
                  </p>
                  <p className="text-slate-400 text-sm">
                    Visited at {new Date(visitor.timestamp).toLocaleString()}
                  </p>
                  <p className="text-slate-500 text-xs mt-1">
                    Last seen: {Math.round((Date.now() - visitor.lastSeen) / 1000)} seconds ago
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
