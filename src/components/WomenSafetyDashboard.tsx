import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { projectId, publicAnonKey } from "../utils/supabase/info";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { AlertCircle, MapPin, Phone, Shield, Clock, CheckCircle, Navigation as NavigationIcon, User } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Avatar, AvatarFallback } from "./ui/avatar";

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface EmergencyAlert {
  id: string;
  timestamp: string;
  severity: string;
  status: string;
  location?: string;
}

interface WomenSafetyDashboardProps {
  user: any;
  accessToken: string;
  onLogout: () => void;
}

export function WomenSafetyDashboard({ user, accessToken, onLogout }: WomenSafetyDashboardProps) {
  const [severity, setSeverity] = useState<string>("Moderate");
  const [alertSent, setAlertSent] = useState(false);
  const [alertStatus, setAlertStatus] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [pastAlerts, setPastAlerts] = useState<EmergencyAlert[]>([]);
  const [showRoute, setShowRoute] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.log("Location access denied:", error);
        }
      );
    }
  }, []);

  // Fetch past alerts
  useEffect(() => {
    fetchPastAlerts();
  }, [user.id]);

  const handleEmergencyCall = async () => {
    setIsLoading(true);
    setAlertSent(false);

    // Get location
    const location = userLocation
      ? `${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`
      : "Location unavailable";

    // Map severity to incident type
    const incidentTypeMap: Record<string, string> = {
      "Low": "Suspicious Activity",
      "Moderate": "Harassment",
      "High": "Physical Threat",
      "Critical": "Emergency Distress"
    };

    const severityLevelMap: Record<string, number> = {
      "Low": 2,
      "Moderate": 3,
      "High": 4,
      "Critical": 5
    };

    try {
      console.log("Sending emergency call with data:", {
        severity,
        incident_type: incidentTypeMap[severity],
        severity_level: severityLevelMap[severity],
        location
      });

      // Use the authenticated API endpoint
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4dc3cf5f/emergency`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            incident_type: incidentTypeMap[severity],
            severity: severityLevelMap[severity],
            description: `Emergency alert sent via Women Safety Dashboard. Severity: ${severity}. Location: ${location}`,
            latitude: userLocation?.lat || null,
            longitude: userLocation?.lng || null,
            district: "Mumbai", // This would be determined from actual location
          }),
        }
      );

      const result = await response.json();
      console.log("Emergency call response:", result);

      if (!response.ok || !result.success) {
        toast.error(result.error || "Failed to send alert. Please try again.");
        setAlertStatus("Failed to send alert");
        console.error("Error sending alert:", result.error);
      } else {
        setAlertSent(true);
        setAlertStatus("Alert Sent Successfully");
        toast.success("Emergency alert sent! Help is on the way.");
        
        // Add to past alerts
        if (result.data) {
          const newAlert: EmergencyAlert = {
            id: result.data.call_id,
            timestamp: new Date(result.data.timestamp).toLocaleString(),
            severity: severity,
            status: "Pending",
            location: result.data.district,
          };
          setPastAlerts([newAlert, ...pastAlerts]);
        }

        // Refresh past alerts list
        setTimeout(() => {
          fetchPastAlerts();
        }, 1000);

        // Auto-hide success message after 5 seconds
        setTimeout(() => {
          setAlertSent(false);
          setAlertStatus("");
        }, 5000);
      }
    } catch (error: any) {
      console.error("Error:", error);
      toast.error("An error occurred. Please try again.");
      setAlertStatus("Error occurred: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPastAlerts = async () => {
    try {
      const { data, error } = await supabase
        .from("helpline_calls")
        .select("*")
        .eq("user_id", user.id)
        .order("timestamp", { ascending: false })
        .limit(5);

      if (data) {
        const mapped = data.map((item: any) => ({
          id: item.call_id || `ALERT-${item.id}`,
          timestamp: new Date(item.timestamp).toLocaleString(),
          severity: item.severity_level >= 4 ? "Critical" : item.severity_level === 3 ? "High" : item.severity_level === 2 ? "Moderate" : "Low",
          status: item.status || "Pending",
          location: item.district,
        }));
        setPastAlerts(mapped);
      }
    } catch (error) {
      console.error("Error fetching past alerts:", error);
    }
  };

  const handleShowRoute = () => {
    setShowRoute(!showRoute);
    if (!showRoute) {
      toast.success("Showing nearest safe route");
    }
  };

  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case "Low": return "text-green-600";
      case "Moderate": return "text-yellow-600";
      case "High": return "text-orange-600";
      case "Critical": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case "Low": return "bg-green-100 text-green-700";
      case "Moderate": return "bg-yellow-100 text-yellow-700";
      case "High": return "bg-orange-100 text-orange-700";
      case "Critical": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-pink-400 via-pink-300 to-purple-300 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-white" />
            <h1 className="text-white">Women Safety Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-white text-sm hidden sm:block">
              Welcome, {user.name}
            </div>
            <button
              onClick={onLogout}
              className="text-white hover:bg-white/20 px-4 py-2 rounded-lg transition-all text-sm"
            >
              Logout
            </button>
            <Avatar className="cursor-pointer hover:ring-2 ring-white transition-all">
              <AvatarFallback className="bg-white text-pink-600">
                {user.name?.charAt(0).toUpperCase() || <User className="w-5 h-5" />}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Main Emergency Panel */}
        <Card className="border-none shadow-2xl bg-white/80 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="flex flex-col items-center space-y-6">
              {/* Emergency Button */}
              <div className="relative">
                <button
                  onClick={handleEmergencyCall}
                  disabled={isLoading}
                  className={`
                    w-64 h-64 rounded-full 
                    bg-gradient-to-br from-red-400 to-pink-500
                    hover:from-red-500 hover:to-pink-600
                    shadow-2xl hover:shadow-pink-500/50
                    transition-all duration-300
                    ${!isLoading && 'animate-pulse'}
                    ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105'}
                    flex items-center justify-center
                    relative
                    overflow-hidden
                  `}
                >
                  {/* Ripple effect rings */}
                  <div className="absolute inset-0 rounded-full bg-red-400 opacity-30 animate-ping" />
                  <div className="absolute inset-4 rounded-full bg-red-300 opacity-20 animate-ping" style={{ animationDelay: '0.5s' }} />
                  
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <Phone className="w-16 h-16 text-white" />
                    <span className="text-white">
                      {isLoading ? "Sending..." : "Emergency Call"}
                    </span>
                  </div>
                </button>
              </div>

              {/* Status Indicator */}
              {alertStatus && (
                <div className={`flex items-center gap-2 px-6 py-3 rounded-full ${
                  alertSent ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                } shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500`}>
                  {alertSent ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <AlertCircle className="w-5 h-5" />
                  )}
                  <span>{alertStatus}</span>
                </div>
              )}

              {/* Severity Selector */}
              <div className="w-full max-w-md space-y-3">
                <label className="text-sm text-gray-600 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Select Severity of Situation
                </label>
                <Select value={severity} onValueChange={setSeverity}>
                  <SelectTrigger className="h-12 border-2 border-pink-200 focus:border-pink-400 bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        Low (Suspicious Activity)
                      </div>
                    </SelectItem>
                    <SelectItem value="Moderate">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        Moderate (Harassment)
                      </div>
                    </SelectItem>
                    <SelectItem value="High">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500" />
                        High (Physical Threat)
                      </div>
                    </SelectItem>
                    <SelectItem value="Critical">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        Critical (Life in Danger)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center justify-center gap-2 text-sm">
                  <span className="text-gray-500">Current Severity:</span>
                  <span className={getSeverityColor(severity)}>{severity}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Safety Routes Section */}
        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-900">
              <MapPin className="w-5 h-5" />
              Safety Routes & Nearby Help
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl h-80 overflow-hidden border-2 border-purple-200">
              {/* Map Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <MapPin className="w-16 h-16 text-purple-400 mx-auto" />
                  <p className="text-purple-700">Map View</p>
                  {userLocation && (
                    <p className="text-xs text-purple-600">
                      Location: {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                    </p>
                  )}
                </div>
              </div>

              {/* Route overlay */}
              {showRoute && (
                <div className="absolute inset-0 bg-purple-500/10 flex items-center justify-center backdrop-blur-sm animate-in fade-in duration-500">
                  <div className="bg-white p-6 rounded-2xl shadow-2xl space-y-3">
                    <div className="flex items-center gap-2 text-purple-900">
                      <NavigationIcon className="w-5 h-5" />
                      <span>Nearest Police Station</span>
                    </div>
                    <p className="text-sm text-gray-600">Distance: 1.2 km</p>
                    <p className="text-sm text-gray-600">ETA: 4 minutes</p>
                    <div className="h-1 bg-purple-200 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 w-3/4 animate-pulse" />
                    </div>
                  </div>
                </div>
              )}

              {/* Safe locations markers */}
              <div className="absolute top-1/4 left-1/3 w-8 h-8 bg-blue-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center animate-pulse">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="absolute top-2/3 right-1/4 w-8 h-8 bg-green-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center animate-pulse">
                <Shield className="w-4 h-4 text-white" />
              </div>
            </div>

            <Button
              onClick={handleShowRoute}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg"
            >
              <NavigationIcon className="w-4 h-4 mr-2" />
              {showRoute ? "Hide Route" : "Show Safe Route"}
            </Button>
          </CardContent>
        </Card>

        {/* Data Log Panel */}
        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-900">
              <Clock className="w-5 h-5" />
              Past Emergency Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pastAlerts.length === 0 ? (
                <p className="text-center text-gray-400 py-8">No past alerts</p>
              ) : (
                pastAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100 hover:shadow-md transition-shadow"
                  >
                    <div className="space-y-1">
                      <p className="text-sm text-gray-900">{alert.id}</p>
                      <p className="text-xs text-gray-500">{alert.timestamp}</p>
                      {alert.location && (
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {alert.location}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={getSeverityBadge(alert.severity)}>
                        {alert.severity}
                      </Badge>
                      <Badge
                        variant={alert.status === "Resolved" ? "default" : "secondary"}
                        className={
                          alert.status === "Resolved"
                            ? "bg-green-100 text-green-700"
                            : alert.status === "In Progress"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }
                      >
                        {alert.status}
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-sm border-t border-purple-100 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-center gap-6 text-sm text-purple-700">
          <a href="#" className="hover:text-pink-600 transition-colors">
            Contact Support
          </a>
          <span className="text-purple-300">•</span>
          <a href="#" className="hover:text-pink-600 transition-colors">
            Privacy Policy
          </a>
        </div>
      </footer>
    </div>
  );
}
