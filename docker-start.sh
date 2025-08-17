#!/bin/bash

echo "🚀 Starting Virtual Wellness Platform with Docker..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not available. Please install Docker Compose first."
    exit 1
fi

echo "📦 Building and starting all services..."
echo "   - Mock API Server (Port 3002)"
echo "   - PostgreSQL Database (Port 5432)"
echo "   - Rails Backend (Port 3001)"
echo "   - React Frontend (Port 3000)"
echo ""

# Build and start all services
docker-compose up --build -d

echo ""
echo "⏳ Waiting for services to start up..."
sleep 10

# Check service status
echo ""
echo "📊 Service Status:"
docker-compose ps

echo ""
echo "🌐 Your application is starting up!"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:3001"
echo "   Mock API: http://localhost:3002"
echo "   Database: localhost:5432"
echo ""
echo "📋 Useful commands:"
echo "   View logs: docker-compose logs -f"
echo "   Stop services: docker-compose down"
echo "   Restart services: docker-compose restart"
echo "   View status: docker-compose ps"
echo ""
echo "⏳ Services will be ready in a few minutes..."
echo "   Check http://localhost:3000/health for frontend status"
echo "   Check http://localhost:3001/up for backend status"
echo "   Check http://localhost:3002/health for mock API status"
