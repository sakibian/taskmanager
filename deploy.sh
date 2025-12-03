#!/bin/bash

# TaskMaster Deployment Script

echo "🚀 TaskMaster Deployment Setup"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run linting
echo "🔍 Running code quality check..."
npm run lint

# Build project
echo "🏗️  Building project..."
npm run build

echo ""
echo "🎉 TaskMaster is ready for deployment!"
echo ""
echo "📋 Next Steps:"
echo "1. Set up your Supabase project following SUPABASE_DEPLOYMENT.md"
echo "2. Copy .env.example to .env.local with your Supabase credentials"
echo "3. Deploy to Vercel: vercel"
echo ""
echo "📞 For support:"
echo "   WhatsApp: +8801715625999"
echo "   Slack: @Sakib (U03R2MEC7HN)"
echo ""