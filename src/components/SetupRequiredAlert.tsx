import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Button } from "./ui/button";
import { AlertCircle, ExternalLink } from "lucide-react";

export function SetupRequiredAlert() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-4">
        <Alert className="border-2 border-red-300 bg-white shadow-2xl">
          <AlertCircle className="h-6 w-6 text-red-600" />
          <AlertTitle className="text-red-900 text-xl mb-4">Database Setup Required</AlertTitle>
          <AlertDescription className="space-y-4 text-gray-700">
            <p>
              The HerMap application requires database tables to be set up in your Supabase project.
            </p>
            
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="font-semibold mb-2">Quick Setup (2 minutes):</p>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>Open your Supabase project dashboard</li>
                <li>Navigate to <strong>SQL Editor</strong></li>
                <li>Copy the SQL commands from <code className="bg-gray-200 px-2 py-1 rounded">QUICK_START.md</code></li>
                <li>Paste and click <strong>Run</strong></li>
              </ol>
            </div>

            <p className="text-sm text-gray-600">
              Need detailed instructions? Check the <code className="bg-gray-200 px-2 py-1 rounded">SUPABASE_SETUP_GUIDE.md</code> file.
            </p>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={() => window.location.reload()}
                className="flex-1"
                variant="outline"
              >
                I've completed the setup - Reload
              </Button>
              <Button
                onClick={() => window.open('https://supabase.com/dashboard', '_blank')}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                Open Supabase Dashboard
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </AlertDescription>
        </Alert>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
          <p className="font-semibold mb-2">📋 What will be created:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><code>users</code> table - Stores user information</li>
            <li><code>helpline_calls</code> table - Stores emergency alerts</li>
            <li>Row Level Security policies for data protection</li>
            <li>Real-time subscriptions for live updates</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
