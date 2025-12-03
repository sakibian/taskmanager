#!/bin/bash

echo "🚀 TaskMaster Database Setup Script"
echo "=================================="

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "❌ .env.local not found. Please run:"
    echo "   cp .env.example .env.local"
    echo "   # Then edit .env.local with your Supabase credentials"
    exit 1
fi

echo "✅ Environment variables found"

# Check if Supabase URL is configured
if grep -q "NEXT_PUBLIC_SUPABASE_URL" .env.local; then
    echo "✅ Supabase URL configured"
else
    echo "❌ NEXT_PUBLIC_SUPABASE_URL not found in .env.local"
    exit 1
fi

# Extract Supabase project URL
SUPABASE_URL=$(grep "NEXT_PUBLIC_SUPABASE_URL" .env.local | cut -d'=' -f2)
echo "🔗 Connecting to: $SUPABASE_URL"

echo ""
echo "📋 Next Steps:"
echo "1. Go to your Supabase dashboard: $SUPABASE_URL"
echo "2. Navigate to SQL Editor"
echo "3. Run the SQL schema from SUPABASE_DEPLOYMENT.md"
echo "4. Verify tables are created"
echo ""
echo "📄 SQL Schema Location: SUPABASE_DEPLOYMENT.md"
echo ""
echo "✅ Database setup script complete!"
echo ""
echo "🚀 After setting up database:"
echo "   npm run dev"
echo "   Visit: http://localhost:3000"
echo "   Test authentication and dashboard"