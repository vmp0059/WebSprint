import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { projectId, publicAnonKey } from "../utils/supabase/info";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Phone,
  MapPin,
  Calendar,
  FileText,
  Loader2
} from "lucide-react";

// Initialize Supabase client
const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface Incident {
  id: string;
  type: string;
  status: "Pending" | "In Progress" | "Resolved";
  district: string;
  description: string;
  location: { x: number; y: number };
  severity: "high" | "medium" | "low";
  timestamp: string;
  callerName: string;
  latitude?: number;
  longitude?: number;
}

// District locations for map positioning (approximate coordinates)
const districtPositions: Record<string, { x: number; y: number }> = {
  "Mumbai": { x: 45, y: 60 },
  "Pune": { x: 65, y: 45 },
  "Nagpur": { x: 80, y: 40 },
  "Thane": { x: 48, y: 58 },
  "Nashik": { x: 55, y: 35 },
  "Aurangabad": { x: 70, y: 50 },
  "Solapur": { x: 75, y: 65 },
  "Kolhapur": { x: 60, y: 75 },
  "Ratnagiri": { x: 45, y: 70 },
  "Ahmednagar": { x: 65, y: 55 },
};

export function DashboardPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [incidentStatus, setIncidentStatus] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [realtimeConnected, setRealtimeConnected] = useState(false);

  // Fetch incidents from Supabase
  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data, error: fetchError } = await supabase
          .from("helpline_calls")
          .select("*")
          .order("timestamp", { ascending: false });

        if (fetchError) {
          console.error("Error fetching incidents:", fetchError);
          setError(`Failed to fetch incidents: ${fetchError.message}`);
          return;
        }

        if (data) {
          const mappedIncidents: Incident[] = data.map((item: any) => {
            const district = item.district || "Unknown";
            const position = districtPositions[district] || { x: 50, y: 50 };

            return {
              id: item.call_id || `INC-${item.id}`,
              type: item.incident_type || "Unknown",
              status: item.status || "Pending",
              district: district,
              description: item.description || "No details provided",
              severity: item.severity_level >= 4 ? "high" : item.severity_level === 3 ? "medium" : "low",
              timestamp: item.timestamp ? new Date(item.timestamp).toLocaleString() : "Unknown",
              callerName: "Anonymous",
              location: position,
              latitude: item.latitude,
              longitude: item.longitude,
            };
          });

          setIncidents(mappedIncidents);
          console.log("Fetched incidents from Supabase:", mappedIncidents);
        }
      } catch (err: any) {
        console.error("Error in fetchIncidents:", err);
        setError(`Error: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();

    // Set up real-time subscription
    const subscription = supabase
      .channel("helpline_calls_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "helpline_calls",
        },
        (payload) => {
          console.log("Real-time update received:", payload);
          toast.info("New incident detected! Refreshing...");
          fetchIncidents(); // Re-fetch on any change
        }
      )
      .subscribe((status) => {
        console.log("Realtime subscription status:", status);
        if (status === "SUBSCRIBED") {
          setRealtimeConnected(true);
          console.log("✅ Real-time updates enabled");
        }
      });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const stats = {
    total: incidents.length,
    active: incidents.filter(i => i.status !== "Resolved").length,
    resolved: incidents.filter(i => i.status === "Resolved").length,
    avgResponseTime: "12 min"
  };

  const handleMarkerClick = (incident: Incident) => {
    setSelectedIncident(incident);
    setIncidentStatus(incident.status);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "#FF6B35";
      case "medium": return "#FFA500";
      case "low": return "#4CAF50";
      default: return "#888";
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="p-6 space-y-6">
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-[#1F3C88]">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-600">Total Incidents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-[#1F3C88]">{loading ? "..." : stats.total}</span>
                <Phone className="w-8 h-8 text-[#1F3C88] opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-[#FF6B35]">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-600">Active Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-[#FF6B35]">{loading ? "..." : stats.active}</span>
                <AlertTriangle className="w-8 h-8 text-[#FF6B35] opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-600">Resolved Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-green-600">{loading ? "..." : stats.resolved}</span>
                <CheckCircle className="w-8 h-8 text-green-500 opacity-20" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-600">Avg. Response Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-blue-600">{stats.avgResponseTime}</span>
                <Clock className="w-8 h-8 text-blue-500 opacity-20" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-[#1F3C88]">Maharashtra - Active Incidents Map</CardTitle>
              <div className="flex items-center gap-3">
                {loading && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Loading data...
                  </div>
                )}
                {realtimeConnected && !loading && (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Live Updates
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-[500px] flex items-center justify-center bg-gray-50 rounded-lg border-2 border-gray-200">
                <div className="text-center">
                  <Loader2 className="w-8 h-8 animate-spin text-[#1F3C88] mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Loading incident data from Supabase...</p>
                </div>
              </div>
            ) : incidents.length === 0 ? (
              <div className="h-[500px] flex items-center justify-center bg-gray-50 rounded-lg border-2 border-gray-200">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">No incidents to display</p>
                  <p className="text-xs text-gray-400 mt-1">Data will appear here when incidents are reported</p>
                </div>
              </div>
            ) : (
              <>
                <div className="relative bg-gradient-to-br from-blue-50 to-gray-100 rounded-lg border-2 border-gray-200 h-[500px] overflow-hidden">
                  {/* Maharashtra outline placeholder */}
                  <svg 
                    viewBox="0 0 100 100" 
                    className="w-full h-full opacity-10"
                    style={{ position: 'absolute', top: 0, left: 0 }}
                  >
                    <path
                      d="M 20,30 L 30,25 L 45,30 L 55,28 L 70,35 L 85,40 L 90,50 L 88,65 L 80,75 L 65,80 L 50,78 L 35,75 L 25,70 L 18,60 L 15,45 Z"
                      fill="#1F3C88"
                    />
                  </svg>

                  {/* District markers */}
                  {incidents.map((incident) => (
                    <div
                      key={incident.id}
                      onClick={() => handleMarkerClick(incident)}
                      style={{
                        position: 'absolute',
                        left: `${incident.location.x}%`,
                        top: `${incident.location.y}%`,
                        transform: 'translate(-50%, -50%)',
                        cursor: 'pointer',
                      }}
                      className="group"
                    >
                      <div 
                        className="w-6 h-6 rounded-full border-2 border-white shadow-lg animate-pulse"
                        style={{ backgroundColor: getSeverityColor(incident.severity) }}
                      />
                      <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs z-10">
                        <p className="text-gray-900">{incident.district}</p>
                        <p className="text-gray-500">{incident.type}</p>
                      </div>
                    </div>
                  ))}

                  {/* Legend */}
                  <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg">
                    <p className="text-xs text-gray-600 mb-2">Severity Level</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded-full bg-[#FF6B35]" />
                        <span>High Risk</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded-full bg-[#FFA500]" />
                        <span>Medium Risk</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded-full bg-[#4CAF50]" />
                        <span>Low Risk</span>
                      </div>
                    </div>
                  </div>

                  {/* Data source indicator */}
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-lg shadow text-xs text-gray-500">
                    Live Data • {incidents.length} incidents
                  </div>
                </div>

                {/* Incident List Below Map */}
                <div className="mt-4 space-y-2">
                  <h3 className="text-sm text-gray-600">Recent Incidents</h3>
                  {incidents.slice(0, 3).map((incident) => (
                    <div
                      key={incident.id}
                      onClick={() => handleMarkerClick(incident)}
                      className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:border-[#1F3C88] cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getSeverityColor(incident.severity) }}
                        />
                        <div>
                          <p className="text-sm text-gray-900">{incident.type}</p>
                          <p className="text-xs text-gray-500">{incident.district} • {incident.timestamp}</p>
                        </div>
                      </div>
                      <Badge
                        variant={incident.status === "Resolved" ? "default" : "secondary"}
                        className={
                          incident.status === "Resolved"
                            ? "bg-green-100 text-green-700"
                            : incident.status === "In Progress"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }
                      >
                        {incident.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Incident Details Drawer */}
      <Sheet open={!!selectedIncident} onOpenChange={() => setSelectedIncident(null)}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
          {selectedIncident && (
            <>
              <SheetHeader>
                <SheetTitle className="text-[#1F3C88]">Incident Details</SheetTitle>
                <SheetDescription>
                  Review and manage incident information
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-500">Call ID</p>
                    <p className="text-[#1F3C88]">{selectedIncident.id}</p>
                  </div>
                  <Badge
                    className={
                      selectedIncident.severity === "high"
                        ? "bg-red-100 text-red-700"
                        : selectedIncident.severity === "medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }
                  >
                    {selectedIncident.severity.toUpperCase()}
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500 flex items-center gap-2 mb-2">
                      <FileText className="w-3 h-3" />
                      Incident Type
                    </label>
                    <p className="text-sm text-gray-900 p-3 bg-gray-50 rounded-lg">
                      {selectedIncident.type}
                    </p>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-3 h-3" />
                      Status
                    </label>
                    <Select value={incidentStatus} onValueChange={setIncidentStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Resolved">Resolved</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 flex items-center gap-2 mb-2">
                      <MapPin className="w-3 h-3" />
                      District
                    </label>
                    <p className="text-sm text-gray-900 p-3 bg-gray-50 rounded-lg">
                      {selectedIncident.district}
                    </p>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 flex items-center gap-2 mb-2">
                      <Calendar className="w-3 h-3" />
                      Timestamp
                    </label>
                    <p className="text-sm text-gray-900 p-3 bg-gray-50 rounded-lg">
                      {selectedIncident.timestamp}
                    </p>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 mb-2 block">
                      Description
                    </label>
                    <Textarea
                      value={selectedIncident.description}
                      readOnly
                      className="min-h-[100px] resize-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1 bg-[#1F3C88] hover:bg-[#2d5ac9]">
                    Update Status
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Add Note
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
