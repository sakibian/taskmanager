# 🚀 TaskMaster Database Connection Guide

## ✅ Current Status
- Environment variables configured
- Supabase URL: https://dboohrmstgtefbgpekyx.supabase.co
- Development server running: http://localhost:3000

## 🔧 Database Setup Steps

### 1. Go to Your Supabase Dashboard
Visit: https://dboohrmstgtefbgpekyx.supabase.co

### 2. Set Up Database Schema
1. Navigate to **SQL Editor**
2. Copy and paste the following SQL:

```sql
-- Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### 3. Test Database Connection
After running the SQL, test the connection:

```bash
curl http://localhost:3000/api/test-db
```

### 4. Verify Tables
Check that tables were created:
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

## 🔍 Troubleshooting

### If you get "Invalid API key" error:
1. Check your .env.local file format
2. Ensure no extra spaces or quotes
3. Verify the API key is the "anon" key, not "service_role"
4. Make sure the URL is correct

### Current API Key Format Check
Your current .env.local should look like:
```env
NEXT_PUBLIC_SUPABASE_URL=https://dboohrmstgtefbgpekyx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRib29ocm1zdGd0ZWZiZ3Bla3l4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3NDksImV4cCI6MjA4MDMxODU0OX0.XVKpNtqsiCLHwCmsG3VFcAJNWn93kiTNkL7k307VC3k
```

## 📞 Support
- **WhatsApp**: +8801715625999
- **Slack**: @Sakib (U03R2MEC7HN)

## ✅ Next Steps
1. Run the SQL schema in Supabase
2. Test the database connection
3. Start using the application
4. Deploy to production when ready