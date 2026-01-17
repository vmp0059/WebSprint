# HerMap - Women Safety Platform

A comprehensive safety platform for women in Maharashtra, featuring a user-facing emergency dashboard and an admin dashboard for police officers to monitor and respond to incidents.

## 🎯 Features

### User Dashboard (Women Safety)
- 🚨 **Emergency Call Button** - Large, prominent button to send instant alerts
- 📊 **Severity Selection** - 4 levels: Low, Moderate, High, Critical
- 🗺️ **Safety Routes** - Map showing nearest safe locations and police stations
- 📱 **Past Alerts** - History of emergency calls with status tracking
- 🔐 **Secure Authentication** - User signup and login with Supabase Auth
- ⚡ **Real-time Updates** - Instant confirmation when alerts are received

### Admin Dashboard (Police Officers)
- 🗺️ **Interactive Maharashtra Map** - SVG-based map with district-level incident markers
- 📊 **Live Statistics** - Total, active, and resolved incidents
- 🔴 **Color-coded Markers** - Red (high), orange (medium), green (low severity)
- 📝 **Incident Drawer** - Detailed view of selected incidents
- ⚡ **Real-time Updates** - New incidents appear automatically
- 📈 **Analytics** - Charts and hotspot visualization
- 🚨 **Alerts Management** - Filter, sort, and update incident status

### Test & Debug Tools
- 🔧 **Test Connection Page** - Verify database setup and data flow
- 📊 **Setup Status Checker** - Visual indicators for table readiness
- 🧪 **Sample Data Generator** - Create test incidents with one click
- 📡 **Real-time Monitor** - See live updates as they happen

## 🚀 Quick Start

### Prerequisites
- Supabase project (free tier works!)
- Modern web browser

### Setup (5 minutes)

1. **Create Database Tables**
   ```sql
   -- Copy and paste this into Supabase SQL Editor
   -- (See QUICK_START.md for full SQL)
   
   CREATE TABLE users (...);
   CREATE TABLE helpline_calls (...);
   ALTER PUBLICATION supabase_realtime ADD TABLE helpline_calls;
   ```

2. **Test the Connection**
   - App opens in "Test Connection" mode
   - Click "Refresh Data"
   - Verify all checkmarks are green ✅

3. **Create a Test User**
   - Switch to "User View"
   - Sign up with test credentials
   - Done! 🎉

See **QUICK_START.md** for detailed instructions.

## 📱 How to Use

### For End Users (Women)

1. **Sign Up / Login**
   - Create account with name, email, password
   - Optional: Add phone number

2. **In Emergency**
   - Select severity level
   - Click the red Emergency Call button
   - Alert is sent immediately to police
   - Confirmation message appears

3. **View History**
   - See all past alerts
   - Check status (Pending/In Progress/Resolved)
   - View timestamps and locations

### For Admin (Police Officers)

1. **Login**
   - Use admin credentials (mock auth for demo)

2. **Monitor Map**
   - View all active incidents on Maharashtra map
   - Click markers to see details
   - Green "Live Updates" badge shows real-time is working

3. **Manage Incidents**
   - Go to Alerts page
   - Filter by status, severity, district
   - Update incident status
   - Add notes

4. **View Analytics**
   - Charts showing trends
   - Hotspot visualization
   - District-wise breakdown

## 🔄 Data Flow

```
User Emergency → Server API → Supabase DB → Real-time → Admin Map
                                    ↓
                               Stored Data
                                    ↓
                            User's Past Alerts
```

**Step by Step:**
1. User clicks Emergency Call button
2. Frontend sends authenticated request to `/emergency` endpoint
3. Backend validates token and inserts into `helpline_calls` table
4. Supabase broadcasts change via Real-time
5. Admin dashboard receives update (< 1 second)
6. Incident appears on map with correct severity color
7. User sees alert in their history

## 🏗️ Architecture

### Frontend
- **React** - UI framework
- **Tailwind CSS** - Styling
- **ShadCN UI** - Component library
- **Supabase Client** - Database & Auth

### Backend
- **Supabase Edge Functions** - Serverless API
- **Hono** - Web framework
- **Row Level Security** - Data protection

### Database
- **PostgreSQL** (via Supabase)
- Tables: `users`, `helpline_calls`
- Real-time subscriptions enabled

## 🔐 Security

- ✅ User authentication required for all emergency calls
- ✅ Row Level Security (RLS) on all tables
- ✅ Users can only access their own data
- ✅ Admins use service role for full access
- ✅ Access tokens validated on every request
- ✅ Service role key never exposed to frontend
- ✅ CORS properly configured

## 📂 Project Structure

```
/
├── components/
│   ├── WomenSafetyDashboard.tsx    # User emergency interface
│   ├── UserLoginPage.tsx            # User authentication
│   ├── DashboardPage.tsx            # Admin map view
│   ├── AlertsPage.tsx               # Admin alerts management
│   ├── AnalyticsPage.tsx            # Admin analytics
│   ├── TestConnectionPage.tsx       # Debug & testing
│   └── ui/                          # ShadCN components
├── supabase/
│   └── functions/
│       └── server/
│           └── index.tsx            # API endpoints
├── utils/
│   └── supabase/
│       └── info.tsx                 # Supabase config
├── App.tsx                          # Main app with view switching
├── QUICK_START.md                   # Setup guide
├── SUPABASE_SETUP_GUIDE.md         # Detailed database setup
└── DATA_FLOW_EXPLAINED.md          # Architecture details
```

## 🎨 Design System

### User Dashboard (Women)
- **Colors**: Pink (#FF6B9D), Purple (#C084FC), White
- **Theme**: Soft, approachable, safe
- **Typography**: Rounded, friendly

### Admin Dashboard (Police)
- **Colors**: Deep Blue (#1F3C88), Safety Orange (#FF6B35)
- **Theme**: Professional, government-style
- **Typography**: Clean, authoritative

## 🧪 Testing

### Manual Testing
1. **User Flow**
   - Sign up as new user
   - Create emergency alert
   - Check past alerts list

2. **Admin Flow**
   - Login as admin
   - Verify alert appears on map
   - Check real-time updates

3. **Test Connection**
   - Use Test Connection page
   - Create sample data
   - Verify database queries

### Automated Checks
- Setup status verification
- Real-time subscription status
- Database table existence
- API endpoint connectivity

## 🐛 Troubleshooting

### Common Issues

**"relation does not exist"**
→ Database tables not created. Run setup SQL.

**Emergency call fails**
→ Check browser console. Verify user is logged in.

**Real-time not working**
→ Enable replication in Supabase: Database → Replication → helpline_calls

**Can't sign up**
→ Verify Supabase Auth is enabled: Authentication → Providers → Email

See **SUPABASE_SETUP_GUIDE.md** for detailed troubleshooting.

## 📊 Database Schema

### users
```sql
id          UUID (PK, references auth.users)
name        TEXT
email       TEXT (unique)
phone       TEXT
created_at  TIMESTAMPTZ
```

### helpline_calls
```sql
id              BIGSERIAL (PK)
call_id         TEXT (unique)
user_id         UUID (FK → users.id)
incident_type   TEXT
status          TEXT
district        TEXT
description     TEXT
severity_level  INTEGER
timestamp       TIMESTAMPTZ
latitude        NUMERIC
longitude       NUMERIC
```

## 🔧 API Endpoints

### User Authentication
- `POST /make-server-4dc3cf5f/user/signup` - Create new user
- `POST /make-server-4dc3cf5f/user/login` - Login (returns token)

### Emergency Calls
- `POST /make-server-4dc3cf5f/emergency` - Create emergency alert (protected)

### Incidents (KV Store)
- `GET /make-server-4dc3cf5f/incidents` - List all
- `POST /make-server-4dc3cf5f/incidents` - Create
- `PUT /make-server-4dc3cf5f/incidents/:id` - Update
- `DELETE /make-server-4dc3cf5f/incidents/:id` - Delete

## 🌟 Features in Detail

### Real-time Updates
- Powered by Supabase Real-time
- WebSocket connection
- Sub-second latency
- Automatic reconnection
- Visual indicator (green badge)

### Emergency Alerts
- 4 severity levels with color coding
- Automatic geolocation (with permission)
- District mapping
- Status tracking
- Timestamp logging

### Safety Features
- No login required to view emergency button
- One-tap alert sending
- Visual confirmation
- Past alerts accessible offline
- Privacy-focused (RLS)

## 📚 Documentation

- **QUICK_START.md** - Get started in 5 minutes
- **SUPABASE_SETUP_GUIDE.md** - Complete database setup
- **DATA_FLOW_EXPLAINED.md** - Architecture and data flow
- **README.md** (this file) - Overview and reference

## 🚀 Deployment

### Development
```bash
npm install
npm run dev
```

### Production
Deploy to Vercel, Netlify, or any static hosting:
```bash
npm run build
```

Configure environment variables:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only)

## 🤝 Contributing

This is a prototype for demonstration purposes. For production use:
1. Implement proper admin authentication
2. Add email notifications
3. Integrate with actual police dispatch systems
4. Add SMS alerts
5. Implement geofencing for automatic district detection
6. Add offline support
7. Implement proper logging and monitoring

## 📝 License

This project is a demonstration prototype for the HerMap women safety platform.

## 🆘 Support

For issues or questions:
1. Check browser console (F12) for errors
2. Review TROUBLESHOOTING section in SUPABASE_SETUP_GUIDE.md
3. Verify database setup in Test Connection page
4. Check Supabase logs in dashboard

## 🎉 Success Criteria

Your setup is complete when:
- ✅ Test Connection shows all green checkmarks
- ✅ User can sign up and login
- ✅ Emergency call creates database entry
- ✅ Alert appears on admin map
- ✅ Real-time updates work (green badge visible)
- ✅ No errors in browser console

---

**Built with ❤️ for women's safety in Maharashtra**

**Tech Stack**: React, TypeScript, Tailwind CSS, Supabase, ShadCN UI

**Version**: 1.0.0
