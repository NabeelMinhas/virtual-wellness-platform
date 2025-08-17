# Virtual Wellness Platform 🏥

A modern, full-stack healthcare application for managing clients and appointments in a wellness clinic. Built with **Ruby on Rails 7.2** API backend, **React 18** frontend, and **PostgreSQL** database, all containerized with Docker for easy deployment and development.

## ✨ Features

### 🎯 Core Functionality
- **Client Management**: View, search, and filter client information
- **Appointment Scheduling**: Create and manage appointments with real-time updates
- **External API Integration**: Seamless data synchronization with external wellness platforms
- **Modern UI/UX**: Responsive Material-UI interface with intuitive navigation
- **Real-time Data**: Live updates and synchronization across all services

### 🔧 Technical Features
- **RESTful API**: Well-structured backend endpoints with proper error handling
- **Data Synchronization**: Automated sync service for external API integration
- **Database Relationships**: Proper PostgreSQL schema with foreign key constraints
- **CORS Configuration**: Secure cross-origin communication between services
- **Health Checks**: Comprehensive monitoring for all Docker services
- **Environment Configuration**: Flexible configuration via environment variables

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │   Rails API     │    │   Mock API      │
│   (Port 3000)   │◄──►│   (Port 3001)   │◄──►│   (Port 3002)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   PostgreSQL    │
                    │   (Port 5432)   │
                    └─────────────────┘
```

## 🎥 Demo Video

Watch a quick demonstration of the Virtual Wellness Platform in action:

**[📺 Watch Demo Video](https://www.loom.com/share/c6746ab1cd104925ba69c1fe62db112d?sid=069bf295-a1b8-411b-9bee-418f57b4d8e6)**

---

## 🚀 Quick Start with Docker

### Prerequisites
- **Docker Desktop** installed and running
- **Git** for cloning the repository
- **4GB+ RAM** available for Docker containers

### 🐳 One-Command Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd virtual-wellness-platform
   ```

2. **Start all services with one command:**
   ```bash
   ./docker-start.sh
   ```

3. **Access your application:**
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:3001
   - **Mock API**: http://localhost:3002
   - **Database**: localhost:5432

### 📊 What Happens When You Run `docker-start.sh`

The script automatically:
- ✅ **Builds** all Docker images (Rails, React, Mock API, PostgreSQL)
- ✅ **Starts** all services in parallel
- ✅ **Configures** networking between services
- ✅ **Sets up** the database with initial data
- ✅ **Performs** health checks on all services
- ✅ **Displays** real-time status updates

### 🎯 Service Ports
| Service | Port | URL | Purpose |
|---------|------|-----|---------|
| **Frontend** | 3000 | http://localhost:3000 | React application |
| **Backend** | 3001 | http://localhost:3001 | Rails API |
| **Mock API** | 3002 | http://localhost:3002 | External API simulation |
| **Database** | 5432 | localhost:5432 | PostgreSQL (internal) |

## 🛠️ Manual Setup (Alternative)

If you prefer to run services individually without Docker:

### Backend Setup
```bash
cd wellness-backend
bundle install
rails db:create db:migrate db:seed
rails server -p 3001
```

### Frontend Setup
```bash
cd wellness-frontend
npm install
npm start
```

### Mock API Setup
```bash
npm install
npm start
```

## 🌐 API Endpoints

### Backend API (Rails)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/clients` | List all clients |
| `GET` | `/api/clients/:id` | Get client details |
| `GET` | `/api/appointments` | List all appointments |
| `GET` | `/api/appointments/:id` | Get appointment details |
| `POST` | `/api/appointments` | Create new appointment |
| `POST` | `/api/sync` | Sync with external API |

### Mock API (External Simulation)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/clients` | Fetch client list |
| `GET` | `/appointments` | Fetch appointment list |
| `POST` | `/appointments` | Create new appointment |
| `GET` | `/health` | Health check |

### Authentication
All Mock API endpoints require the API key: `demo123`
```bash
curl -H "Authorization: Bearer demo123" http://localhost:3002/clients
```

## 📊 Database Schema

### Clients Table
```sql
CREATE TABLE clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR NOT NULL,
  email VARCHAR NOT NULL UNIQUE,
  phone VARCHAR NOT NULL,
  external_id VARCHAR NOT NULL UNIQUE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

### Appointments Table
```sql
CREATE TABLE appointments (
  id SERIAL PRIMARY KEY,
  client_id INTEGER REFERENCES clients(id),
  time TIMESTAMP NOT NULL,
  external_id VARCHAR NOT NULL UNIQUE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

## 🧪 Testing & Development

### Quick Test Flow
1. **Start services**: `./docker-start.sh`
2. **Open frontend**: http://localhost:3000
3. **Navigate**: Dashboard → Clients → Appointments
4. **Test sync**: Use the sync button to fetch external data
5. **Create appointment**: Fill out the appointment form

### Development Commands
```bash
# View service logs
docker-compose logs -f [service-name]

# Restart a service
docker-compose restart [service-name]

# Stop all services
docker-compose down

# Rebuild and start
docker-compose up --build -d
```

### Rake Tasks (Backend)
```bash
# Access Rails console
docker-compose exec wellness-backend rails console

# Run migrations
docker-compose exec wellness-backend rails db:migrate

# Sync data manually
docker-compose exec wellness-backend rails sync:all
```

## 🔧 Configuration

### Environment Variables
```bash
# Backend (Rails)
RAILS_ENV=development
DATABASE_URL=postgresql://postgres:password@wellness-postgres:5432/wellness_backend_development

# External API
EXTERNAL_API_BASE_URL=http://localhost:3002
EXTERNAL_API_KEY=demo123

# Frontend
REACT_APP_API_BASE_URL=http://localhost:3001
```

### CORS Configuration
The backend allows requests from:
- `http://localhost:3000` (React development)
- `http://localhost:3001` (Rails API)

## 📱 User Interface

### Dashboard
- **Overview statistics**: Client count, appointment count
- **Quick actions**: Navigate to different sections
- **Manual sync**: Trigger data synchronization

### Client Management
- **Search functionality**: Find clients by name, email, or phone
- **Client cards**: Display contact information and appointment count
- **Responsive grid**: Adapts to different screen sizes

### Appointment Management
- **Upcoming appointments**: Chronologically ordered list
- **Status indicators**: Color-coded by date (Past, Today, Upcoming)
- **Search and filter**: Find specific appointments

### Appointment Creation
- **Client selection**: Dropdown with all available clients
- **Date/time picker**: User-friendly scheduling interface
- **Form validation**: Ensures data integrity
- **Real-time feedback**: Success/error messages

## 🚀 Deployment

### Production Considerations
1. **Environment variables**: Set production values
2. **Database**: Use production PostgreSQL instance
3. **SSL**: Configure HTTPS for production domains
4. **Monitoring**: Set up health checks and logging
5. **Scaling**: Consider horizontal scaling for high traffic

### Docker Production
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy with production config
docker-compose -f docker-compose.prod.yml up -d
```

## 🐛 Troubleshooting

### Common Issues & Solutions

#### 1. Port Already in Use
```bash
# Check what's using the port
lsof -i :3000

# Kill the process
kill -9 <PID>
```

#### 2. Docker Build Failures
```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache
```

#### 3. Database Connection Issues
```bash
# Check PostgreSQL container
docker-compose logs wellness-postgres

# Restart database
docker-compose restart wellness-postgres
```

#### 4. Frontend Not Loading
```bash
# Check frontend logs
docker-compose logs wellness-frontend

# Verify nginx configuration
docker-compose exec wellness-frontend nginx -t
```

### Health Check Endpoints
- **Frontend**: http://localhost:3000/health
- **Backend**: http://localhost:3001/up
- **Mock API**: http://localhost:3002/health

## 🔮 Future Enhancements

### Planned Features
- [ ] **User Authentication**: Login/logout system with role-based access
- [ ] **Advanced Search**: Full-text search with filters and sorting
- [ ] **Calendar Integration**: Google Calendar, Outlook integration
- [ ] **Email Notifications**: Appointment reminders and confirmations
- [ ] **Mobile App**: Native iOS and Android applications
- [ ] **Real-time Updates**: WebSocket integration for live data
- [ ] **Analytics Dashboard**: Client and appointment statistics
- [ ] **Client Portal**: Self-service appointment booking
- [ ] **Payment Integration**: Stripe/PayPal for services
- [ ] **Video Consultations**: Zoom/Teams integration
