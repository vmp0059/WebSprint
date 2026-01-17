import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { projectId, publicAnonKey } from "../utils/supabase/info";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CheckCircle, XCircle, RefreshCw, Database, Users, Shield } from "lucide-react";
import { toast } from "sonner@2.0.3";

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

export function TestConnectionPage() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<"checking" | "connected" | "error">("checking");
  const [lastUpdate, setLastUpdate] = useState<string>("");
  const [setupStatus, setSetupStatus] = useState<{
    usersTable: boolean;
    helplineTable: boolean;
    realtime: boolean;
  }>({
    usersTable: false,
    helplineTable: false,
    realtime: false,
  });

  const checkConnection = async () => {
    setLoading(true);
    setConnectionStatus("checking");
    
    try {
      // Check if helpline_calls table exists
      const { data, error } = await supabase
        .from("helpline_calls")
        .select("*")
        .order("timestamp", { ascending: false })
        .limit(10);

      if (error) {
        console.error("Connection error:", error);
        setConnectionStatus("error");
        
        if (error.message.includes("relation") && error.message.includes("does not exist")) {
          toast.error("Database tables not found. Please run the setup SQL.");
          setSetupStatus(prev => ({ ...prev, helplineTable: false }));
        } else {
          toast.error(`Database connection failed: ${error.message}`);
        }
      } else {
        setConnectionStatus("connected");
        setIncidents(data || []);
        setLastUpdate(new Date().toLocaleTimeString());
        toast.success(`Connected! Found ${data?.length || 0} incidents`);
        setSetupStatus(prev => ({ ...prev, helplineTable: true }));
      }

      // Check if users table exists
      const { error: usersError } = await supabase
        .from("users")
        .select("id")
        .limit(1);

      setSetupStatus(prev => ({ ...prev, usersTable: !usersError }));

    } catch (err: any) {
      console.error("Error:", err);
      setConnectionStatus("error");
      toast.error("Failed to connect to database");
    } finally {
      setLoading(false);
    }
  };

  const createTestAlert = async () => {
    try {
      const { data, error } = await supabase
        .from("helpline_calls")
        .insert([
          {
            call_id: `TEST-${Date.now()}`,
            incident_type: "Test Alert",
            status: "Pending",
            district: "Mumbai",
            description: "This is a test alert to verify connection between User and Admin dashboards",
            severity_level: 3,
            timestamp: new Date().toISOString(),
            latitude: 19.0760,
            longitude: 72.8777,
          },
        ])
        .select();

      if (error) {
        toast.error(`Failed to create test alert: ${error.message}`);
      } else {
        toast.success("Test alert created successfully!");
        checkConnection(); // Refresh the list
      }
    } catch (err: any) {
      toast.error("Error creating test alert");
      console.error(err);
    }
  };

  const deleteAllTestAlerts = async () => {
    try {
      const { error } = await supabase
        .from("helpline_calls")
        .delete()
        .like("call_id", "TEST-%");

      if (error) {
        toast.error(`Failed to delete test alerts: ${error.message}`);
      } else {
        toast.success("Test alerts deleted successfully!");
        checkConnection();
      }
    } catch (err: any) {
      toast.error("Error deleting test alerts");
      console.error(err);
    }
  };

  useEffect(() => {
    checkConnection();

    // Set up real-time subscription
    const subscription = supabase
      .channel("test_connection_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "helpline_calls",
        },
        (payload) => {
          console.log("Real-time update received:", payload);
          toast.info("Real-time update detected!");
          checkConnection();
        }
      )
      .subscribe((status) => {
        console.log("Subscription status:", status);
      });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-[#1F3C88]">Database Connection Test</h1>
          <p className="text-gray-600">Verify data flow between User Dashboard and Admin Dashboard</p>
        </div>

        {/* Setup Status */}
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <Database className="w-5 h-5" />
              Database Setup Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <span className="text-sm">Users Table</span>
              {setupStatus.usersTable ? (
                <Badge className="bg-green-100 text-green-700">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Ready
                </Badge>
              ) : (
                <Badge className="bg-red-100 text-red-700">
                  <XCircle className="w-3 h-3 mr-1" />
                  Not Found
                </Badge>
              )}
            </div>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <span className="text-sm">Helpline Calls Table</span>
              {setupStatus.helplineTable ? (
                <Badge className="bg-green-100 text-green-700">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Ready
                </Badge>
              ) : (
                <Badge className="bg-red-100 text-red-700">
                  <XCircle className="w-3 h-3 mr-1" />
                  Not Found
                </Badge>
              )}
            </div>
            {(!setupStatus.usersTable || !setupStatus.helplineTable) && (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
                ⚠️ Please run the SQL setup commands from <code>SUPABASE_SETUP_GUIDE.md</code> in your Supabase SQL Editor.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Connection Status */}
        <Card className="border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Connection Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                {connectionStatus === "checking" && (
                  <>
                    <RefreshCw className="w-5 h-5 text-blue-500 animate-spin" />
                    <span>Checking connection...</span>
                  </>
                )}
                {connectionStatus === "connected" && (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-green-700">Connected to Supabase</span>
                  </>
                )}
                {connectionStatus === "error" && (
                  <>
                    <XCircle className="w-5 h-5 text-red-500" />
                    <span className="text-red-700">Connection Error</span>
                  </>
                )}
              </div>
              {lastUpdate && (
                <span className="text-sm text-gray-500">Last updated: {lastUpdate}</span>
              )}
            </div>

            <div className="flex gap-3">
              <Button onClick={checkConnection} disabled={loading} className="flex-1">
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh Data
              </Button>
              <Button onClick={createTestAlert} variant="outline" className="flex-1">
                <Users className="w-4 h-4 mr-2" />
                Create Test Alert
              </Button>
              <Button onClick={deleteAllTestAlerts} variant="outline" className="flex-1">
                <XCircle className="w-4 h-4 mr-2" />
                Clear Test Alerts
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Data Flow Diagram */}
        <Card className="border-2 border-purple-200">
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-4 p-6">
              <div className="flex-1 text-center space-y-2">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <p className="text-sm">User Dashboard</p>
                <p className="text-xs text-gray-500">Creates emergency alerts</p>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <div className="h-1 w-32 bg-gradient-to-r from-pink-400 to-blue-400 rounded-full" />
                  <Database className="w-8 h-8 text-purple-600 mx-auto" />
                  <p className="text-xs text-gray-500">Supabase Database</p>
                  <Badge className="bg-purple-100 text-purple-700">helpline_calls</Badge>
                </div>
              </div>

              <div className="flex-1 text-center space-y-2">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <p className="text-sm">Admin Dashboard</p>
                <p className="text-xs text-gray-500">Monitors & manages alerts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Database Records */}
        <Card className="border-2 border-purple-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                Database Records ({incidents.length})
              </CardTitle>
              <Badge variant="outline">{lastUpdate || "Not loaded"}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-gray-500">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
                Loading...
              </div>
            ) : incidents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Database className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No incidents found in database</p>
                <p className="text-sm mt-2">Click "Create Test Alert" to add sample data</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {incidents.map((incident, index) => (
                  <div
                    key={incident.id || index}
                    className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="text-sm">
                          <span className="text-gray-500">ID:</span>{" "}
                          <span className="text-gray-900">{incident.call_id || incident.id}</span>
                        </p>
                        <p className="text-sm">
                          <span className="text-gray-500">Type:</span>{" "}
                          <span className="text-gray-900">{incident.incident_type}</span>
                        </p>
                        <p className="text-sm">
                          <span className="text-gray-500">District:</span>{" "}
                          <span className="text-gray-900">{incident.district}</span>
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(incident.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge
                          className={
                            incident.severity_level >= 4
                              ? "bg-red-100 text-red-700"
                              : incident.severity_level === 3
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                          }
                        >
                          Level {incident.severity_level}
                        </Badge>
                        <Badge
                          variant={incident.status === "Resolved" ? "default" : "secondary"}
                          className={
                            incident.status === "Resolved"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }
                        >
                          {incident.status}
                        </Badge>
                      </div>
                    </div>
                    {incident.description && (
                      <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                        {incident.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-blue-900">Testing Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-blue-800">
            <p>✅ <strong>Step 1:</strong> Click "Create Test Alert" to add a sample incident to the database</p>
            <p>✅ <strong>Step 2:</strong> Switch to "User View" and create an emergency alert</p>
            <p>✅ <strong>Step 3:</strong> Switch to "Admin View" and verify the alert appears on the dashboard map</p>
            <p>✅ <strong>Step 4:</strong> Check that real-time updates work (new alerts appear automatically)</p>
            <p>💡 <strong>Tip:</strong> Open browser console (F12) to see detailed logs of database operations</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
