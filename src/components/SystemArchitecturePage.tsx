import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Database, 
  Shield, 
  Users, 
  Server, 
  Lock, 
  ArrowRight, 
  CheckCircle,
  AlertCircle,
  Zap,
  Globe,
  Code,
  Layers
} from "lucide-react";

export function SystemArchitecturePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 mb-6">
          <h1 className="text-indigo-900">HerMap System Architecture</h1>
          <p className="text-gray-600">Visual representation of the complete platform</p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Card className="border-2 border-pink-200 bg-gradient-to-br from-pink-50 to-pink-100">
              <CardContent className="p-4 text-center">
                <Shield className="w-8 h-8 mx-auto mb-2 text-pink-600" />
                <div className="text-2xl text-pink-900">2</div>
                <p className="text-xs text-pink-700">User Dashboards</p>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-green-100">
              <CardContent className="p-4 text-center">
                <Server className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl text-green-900">3</div>
                <p className="text-xs text-green-700">API Endpoints</p>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100">
              <CardContent className="p-4 text-center">
                <Database className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <div className="text-2xl text-purple-900">2</div>
                <p className="text-xs text-purple-700">Database Tables</p>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100">
              <CardContent className="p-4 text-center">
                <Lock className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl text-blue-900">4</div>
                <p className="text-xs text-blue-700">Security Layers</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white border-2 border-purple-200">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="dataflow">Data Flow</TabsTrigger>
            <TabsTrigger value="auth">Authentication</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          {/* OVERVIEW TAB */}
          <TabsContent value="overview" className="space-y-6">
            <Card className="border-2 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="w-6 h-6" />
                  Complete System Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-6">
                  {/* User Interface */}
                  <div className="space-y-4">
                    <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl p-6 border-2 border-pink-300 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center">
                          <Shield className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-pink-900">User Interface</h3>
                          <p className="text-xs text-pink-700">Women's Safety Dashboard</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <p className="text-sm text-gray-900">🔐 Login/Signup</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <p className="text-sm text-gray-900">🚨 Emergency Button</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <p className="text-sm text-gray-900">📊 Past Alerts</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <p className="text-sm text-gray-900">🗺️ Safety Routes</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl p-6 border-2 border-blue-300 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-blue-900">Admin Interface</h3>
                          <p className="text-xs text-blue-700">Police Dashboard</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <p className="text-sm text-gray-900">🗺️ Maharashtra Map</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <p className="text-sm text-gray-900">📊 Live Statistics</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <p className="text-sm text-gray-900">⚡ Real-time Updates</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <p className="text-sm text-gray-900">📈 Analytics</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Backend Server */}
                  <div className="space-y-4">
                    <div className="flex flex-col items-center justify-center h-full">
                      <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-xl p-6 border-2 border-green-300 shadow-lg w-full">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                            <Server className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-green-900">Backend Server</h3>
                            <p className="text-xs text-green-700">Edge Functions</p>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-green-400">
                            <p className="text-sm text-gray-900">POST /user/signup</p>
                            <p className="text-xs text-gray-500">Create account</p>
                          </div>
                          <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-green-400">
                            <p className="text-sm text-gray-900">POST /user/login</p>
                            <p className="text-xs text-gray-500">Authenticate</p>
                          </div>
                          <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-red-400">
                            <div className="flex items-center gap-2">
                              <Lock className="w-3 h-3 text-red-600" />
                              <p className="text-sm text-gray-900">POST /emergency</p>
                            </div>
                            <p className="text-xs text-gray-500">Protected route</p>
                          </div>
                        </div>

                        <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                          <p className="text-xs text-yellow-800">
                            <strong>Token Validation</strong>
                            <br />Verifies user identity on every request
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Supabase Cloud */}
                  <div className="space-y-4">
                    <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-xl p-6 border-2 border-purple-300 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                          <Database className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-purple-900">Supabase Cloud</h3>
                          <p className="text-xs text-purple-700">Database & Auth</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="bg-white rounded-lg p-3 shadow-sm border-l-4 border-purple-400">
                          <p className="text-sm text-gray-900">🔐 Auth Service</p>
                          <p className="text-xs text-gray-500">User authentication</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm border-l-4 border-blue-400">
                          <p className="text-sm text-gray-900">👥 users table</p>
                          <p className="text-xs text-gray-500">User profiles</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm border-l-4 border-red-400">
                          <p className="text-sm text-gray-900">🚨 helpline_calls</p>
                          <p className="text-xs text-gray-500">Emergency alerts</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm border-l-4 border-green-400">
                          <p className="text-sm text-gray-900">⚡ Realtime</p>
                          <p className="text-xs text-gray-500">WebSocket updates</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connection Arrows */}
                <div className="mt-8 flex items-center justify-center gap-4">
                  <Badge className="bg-pink-500">Frontend</Badge>
                  <ArrowRight className="w-6 h-6 text-gray-400" />
                  <Badge className="bg-green-500">API</Badge>
                  <ArrowRight className="w-6 h-6 text-gray-400" />
                  <Badge className="bg-purple-500">Database</Badge>
                  <ArrowRight className="w-6 h-6 text-gray-400" />
                  <Badge className="bg-blue-500">Admin</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* DATA FLOW TAB */}
          <TabsContent value="dataflow" className="space-y-6">
            <Card className="border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  Emergency Alert Data Flow
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Step 1 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white">
                      1
                    </div>
                    <div className="flex-1 bg-pink-50 rounded-lg p-4 border-2 border-pink-200">
                      <h4 className="text-pink-900 mb-2">User Creates Alert</h4>
                      <p className="text-sm text-gray-700 mb-2">User selects severity and clicks Emergency Call button</p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Severity: High</Badge>
                        <Badge variant="outline">Location: Mumbai</Badge>
                        <Badge variant="outline">Timestamp: Now</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="w-8 h-8 text-gray-300 transform rotate-90" />
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white">
                      2
                    </div>
                    <div className="flex-1 bg-green-50 rounded-lg p-4 border-2 border-green-200">
                      <h4 className="text-green-900 mb-2">API Request Sent</h4>
                      <div className="bg-gray-900 rounded p-3 text-green-400 text-xs overflow-x-auto">
                        <pre>{`POST /emergency
Headers:
  Authorization: Bearer eyJhbGc...
Body:
  severity_level: 5
  incident_type: "Physical Threat"
  latitude: 19.0760
  longitude: 72.8777`}</pre>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="w-8 h-8 text-gray-300 transform rotate-90" />
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white">
                      3
                    </div>
                    <div className="flex-1 bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                      <h4 className="text-purple-900 mb-2">Server Validates Token</h4>
                      <p className="text-sm text-gray-700 mb-2">Backend extracts and validates user access token</p>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-green-700">User authenticated: user_id extracted</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="w-8 h-8 text-gray-300 transform rotate-90" />
                  </div>

                  {/* Step 4 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white">
                      4
                    </div>
                    <div className="flex-1 bg-indigo-50 rounded-lg p-4 border-2 border-indigo-200">
                      <h4 className="text-indigo-900 mb-2">Database Insert</h4>
                      <div className="bg-gray-900 rounded p-3 text-blue-400 text-xs overflow-x-auto">
                        <pre>{`INSERT INTO helpline_calls
VALUES (
  call_id: '181-1730000000',
  user_id: 'uuid-here',
  severity_level: 5,
  status: 'Pending',
  ...
)`}</pre>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center gap-8">
                    <div className="flex flex-col items-center">
                      <ArrowRight className="w-8 h-8 text-gray-300 transform rotate-90" />
                      <span className="text-xs text-gray-500 mt-2">Real-time</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <ArrowRight className="w-8 h-8 text-gray-300 transform rotate-90" />
                      <span className="text-xs text-gray-500 mt-2">Query</span>
                    </div>
                  </div>

                  {/* Step 5 - Split */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white">
                        5a
                      </div>
                      <div className="flex-1 bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                        <h4 className="text-blue-900 mb-2">Admin Dashboard</h4>
                        <p className="text-sm text-gray-700">Real-time update via WebSocket</p>
                        <div className="mt-2 flex items-center gap-2 text-xs text-green-700">
                          <Zap className="w-4 h-4" />
                          <span>&lt; 1 second latency</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white">
                        5b
                      </div>
                      <div className="flex-1 bg-orange-50 rounded-lg p-4 border-2 border-orange-200">
                        <h4 className="text-orange-900 mb-2">User Past Alerts</h4>
                        <p className="text-sm text-gray-700">Added to user's alert history</p>
                        <div className="mt-2 flex items-center gap-2 text-xs text-green-700">
                          <CheckCircle className="w-4 h-4" />
                          <span>Confirmation shown</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AUTHENTICATION TAB */}
          <TabsContent value="auth" className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              {/* Signup Flow */}
              <Card className="border-2 border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-900">User Signup Flow</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">1</div>
                      <span className="text-sm text-gray-900">User fills signup form</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">Name, email, password, phone</div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">2</div>
                      <span className="text-sm text-gray-900">POST /user/signup</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">Frontend sends data to backend</div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">3</div>
                      <span className="text-sm text-gray-900">Supabase Auth creates user</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">Email confirmed automatically (demo)</div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">4</div>
                      <span className="text-sm text-gray-900">Profile stored in users table</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">Name, email, phone saved</div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs">5</div>
                      <span className="text-sm text-gray-900">Auto-login user</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">Return access_token</div>
                  </div>
                </CardContent>
              </Card>

              {/* Login Flow */}
              <Card className="border-2 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-900">User Login Flow</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">1</div>
                      <span className="text-sm text-gray-900">User enters credentials</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">Email and password</div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">2</div>
                      <span className="text-sm text-gray-900">signInWithPassword()</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">Supabase validates credentials</div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">3</div>
                      <span className="text-sm text-gray-900">Auth returns session</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">access_token + user data</div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">4</div>
                      <span className="text-sm text-gray-900">Fetch user profile</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">SELECT * FROM users WHERE id = ...</div>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">5</div>
                      <span className="text-sm text-gray-900">Store in app state</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-8">user, accessToken, isLoggedIn</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Token Validation */}
            <Card className="border-2 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-900">
                  <Lock className="w-6 h-6" />
                  Protected Route: Token Validation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                    <h4 className="text-sm mb-2">1. Client Request</h4>
                    <div className="bg-gray-900 rounded p-2 text-purple-400 text-xs">
                      <pre>{`Authorization:
Bearer eyJhbGc...`}</pre>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                    <h4 className="text-sm mb-2">2. Server Validates</h4>
                    <div className="bg-gray-900 rounded p-2 text-purple-400 text-xs">
                      <pre>{`const { user } = 
await getUser(
  token
)`}</pre>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                    <h4 className="text-sm mb-2">3. Response</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-green-700">
                        <CheckCircle className="w-4 h-4" />
                        <span>Valid → Process request</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-red-700">
                        <AlertCircle className="w-4 h-4" />
                        <span>Invalid → 401 Error</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* DATABASE TAB */}
          <TabsContent value="database" className="space-y-6">
            <Card className="border-2 border-indigo-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-6 h-6" />
                  Database Schema & Relationships
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-6">
                  {/* auth.users */}
                  <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-300">
                    <div className="flex items-center gap-2 mb-4">
                      <Lock className="w-5 h-5 text-yellow-700" />
                      <h3 className="text-yellow-900">auth.users</h3>
                    </div>
                    <p className="text-xs text-yellow-700 mb-4">Supabase Managed</p>
                    
                    <div className="space-y-2">
                      <div className="bg-white rounded p-2 text-xs border-l-4 border-yellow-500">
                        <strong className="text-gray-900">id</strong> <span className="text-gray-900">UUID 🔑</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">email TEXT</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">encrypted_password</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">user_metadata JSONB</span>
                      </div>
                    </div>
                  </div>

                  {/* users */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-300">
                    <div className="flex items-center gap-2 mb-4">
                      <Users className="w-5 h-5 text-blue-700" />
                      <h3 className="text-blue-900">users</h3>
                    </div>
                    <p className="text-xs text-blue-700 mb-4">User Profiles</p>
                    
                    <div className="space-y-2">
                      <div className="bg-white rounded p-2 text-xs border-l-4 border-blue-500">
                        <strong className="text-gray-900">id</strong> <span className="text-gray-900">UUID 🔑</span>
                        <div className="text-gray-500">→ auth.users.id</div>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">name TEXT</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">email TEXT (unique)</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">phone TEXT</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">created_at TIMESTAMPTZ</span>
                      </div>
                    </div>
                  </div>

                  {/* helpline_calls */}
                  <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border-2 border-red-300">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertCircle className="w-5 h-5 text-red-700" />
                      <h3 className="text-red-900">helpline_calls</h3>
                    </div>
                    <p className="text-xs text-red-700 mb-4">Emergency Alerts</p>
                    
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      <div className="bg-white rounded p-2 text-xs border-l-4 border-red-500">
                        <strong className="text-gray-900">id</strong> <span className="text-gray-900">BIGSERIAL 🔑</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">call_id TEXT (unique)</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs border-l-4 border-blue-500">
                        <strong className="text-gray-900">user_id</strong> <span className="text-gray-900">UUID</span>
                        <div className="text-gray-500">→ users.id</div>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">incident_type TEXT</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">status TEXT</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">district TEXT</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">description TEXT</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">severity_level INTEGER</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">timestamp TIMESTAMPTZ</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">latitude NUMERIC</span>
                      </div>
                      <div className="bg-white rounded p-2 text-xs">
                        <span className="text-gray-900">longitude NUMERIC</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Relationships */}
                <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200">
                  <h4 className="mb-3">🔗 Relationships</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-yellow-500">auth.users</Badge>
                      <ArrowRight className="w-4 h-4" />
                      <Badge className="bg-blue-500">users</Badge>
                      <span className="text-xs text-gray-600">One-to-One (id)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-blue-500">users</Badge>
                      <ArrowRight className="w-4 h-4" />
                      <Badge className="bg-red-500">helpline_calls</Badge>
                      <span className="text-xs text-gray-600">One-to-Many (user_id)</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* SECURITY TAB */}
          <TabsContent value="security" className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              {/* RLS Policies - users */}
              <Card className="border-2 border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-900">users Table - RLS Policies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm">SELECT Policy</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-6">
                      Users can read own data
                      <div className="mt-1 bg-gray-900 text-green-400 p-2 rounded">
                        USING (auth.uid() = id)
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm">UPDATE Policy</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-6">
                      Users can update own data
                      <div className="mt-1 bg-gray-900 text-green-400 p-2 rounded">
                        USING (auth.uid() = id)
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm">INSERT Policy</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-6">
                      Service role only (signup)
                      <div className="mt-1 bg-gray-900 text-green-400 p-2 rounded">
                        WITH CHECK (true)
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* RLS Policies - helpline_calls */}
              <Card className="border-2 border-red-200">
                <CardHeader>
                  <CardTitle className="text-red-900">helpline_calls - RLS Policies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-400">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-red-600" />
                      <span className="text-sm">SELECT Policy (Users)</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-6">
                      Users see own calls only
                      <div className="mt-1 bg-gray-900 text-red-400 p-2 rounded">
                        USING (auth.uid() = user_id)
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 rounded-lg p-4 border-l-4 border-blue-400">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span className="text-sm">SELECT Policy (Admin)</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-6">
                      Service role sees all
                      <div className="mt-1 bg-gray-900 text-blue-400 p-2 rounded">
                        USING (true)
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-400">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-red-600" />
                      <span className="text-sm">INSERT Policy</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-6">
                      Users can create own calls
                      <div className="mt-1 bg-gray-900 text-red-400 p-2 rounded">
                        WITH CHECK (auth.uid() = user_id)
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 rounded-lg p-4 border-l-4 border-purple-400">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-purple-600" />
                      <span className="text-sm">UPDATE Policy</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-6">
                      Service role only (status)
                      <div className="mt-1 bg-gray-900 text-purple-400 p-2 rounded">
                        USING (true)
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Security Layers */}
            <Card className="border-2 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-6 h-6" />
                  Security Layers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Layer 1 */}
                  <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-4 border-l-4 border-pink-400">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-sm">1</div>
                      <h4>Frontend Security</h4>
                    </div>
                    <div className="ml-11 space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Supabase Anon Key (public)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>User access token in state</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>No service role exposure</span>
                      </div>
                    </div>
                  </div>

                  {/* Layer 2 */}
                  <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border-l-4 border-green-400">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm">2</div>
                      <h4>Backend Security</h4>
                    </div>
                    <div className="ml-11 space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Service Role Key (private)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Token validation on protected routes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Input sanitization</span>
                      </div>
                    </div>
                  </div>

                  {/* Layer 3 */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-l-4 border-blue-400">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm">3</div>
                      <h4>Database Security</h4>
                    </div>
                    <div className="ml-11 space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Row Level Security (RLS)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Foreign key constraints</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Unique constraints</span>
                      </div>
                    </div>
                  </div>

                  {/* Layer 4 */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border-l-4 border-purple-400">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm">4</div>
                      <h4>Network Security</h4>
                    </div>
                    <div className="ml-11 space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>HTTPS only</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>CORS configured</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Rate limiting</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}