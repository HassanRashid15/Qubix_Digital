-- Supabase Setup SQL for DocCode Project
-- This script sets up the database schema and storage for the DocCode application

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  about TEXT,
  about_copy TEXT,
  live_url TEXT,
  github_url TEXT,
  logo_url TEXT,
  cover_image_url TEXT,
  screenshots TEXT[],
  tags TEXT[],
  case_study JSONB,
  category TEXT,
  published BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for projects table
DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create storage bucket for project images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('projects', 'projects', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'])
ON CONFLICT (id) DO NOTHING;

-- Note: Storage bucket policies must be configured in the Supabase dashboard
-- Go to Storage > projects > Policies and add:
-- 1. Public Read Access (SELECT) for anon and authenticated roles
-- 2. Authenticated Upload Access (INSERT) for authenticated role
-- 3. Authenticated Update Access (UPDATE) for authenticated role
-- 4. Authenticated Delete Access (DELETE) for authenticated role

-- Create index on projects table for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_published ON projects(published);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON projects(sort_order);

-- Create function to delete project files when project is deleted
CREATE OR REPLACE FUNCTION delete_project_files()
RETURNS TRIGGER AS $$
BEGIN
  -- Delete all files in the project's storage folder
  DELETE FROM storage.objects
  WHERE bucket_id = 'projects'
  AND name LIKE OLD.id || '/%';
  RETURN OLD;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to delete storage files when project is deleted
DROP TRIGGER IF EXISTS delete_project_storage_files ON projects;
CREATE TRIGGER delete_project_storage_files
  BEFORE DELETE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION delete_project_files();

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE projects TO authenticated;
GRANT SELECT ON TABLE projects TO anon;

-- Insert sample projects with Unsplash images
INSERT INTO projects (
  slug,
  title,
  subtitle,
  description,
  about,
  about_copy,
  live_url,
  github_url,
  logo_url,
  cover_image_url,
  screenshots,
  tags,
  case_study,
  category,
  published,
  sort_order
) VALUES
(
  'ecommerce-platform',
  'E-Commerce Platform',
  'Modern Shopping Experience',
  'A full-featured e-commerce platform with real-time inventory management and seamless checkout experience.',
  'We built a comprehensive e-commerce solution that handles thousands of products with sub-second response times.',
  'The platform features advanced search capabilities, personalized recommendations, and a robust admin dashboard for inventory management.',
  'https://example.com',
  'https://github.com/example/ecommerce',
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&h=1000&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1557821552-17105176677c?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&h=1000&fit=crop'
  ],
  ARRAY['React', 'Node.js', 'PostgreSQL', 'Stripe'],
  '{
    "challenge": ["Slow page loads", "Complex checkout process", "Limited payment options"],
    "solution": ["Implemented caching", "Streamlined checkout flow", "Added multiple payment gateways"],
    "results": ["40% faster load times", "60% increase in conversions", "99.9% uptime"]
  }'::jsonb,
  'web',
  true,
  1
),
(
  'mobile-banking-app',
  'Mobile Banking App',
  'Secure Financial Management',
  'A secure mobile banking application with biometric authentication and real-time transaction monitoring.',
  'We developed a mobile-first banking solution that prioritizes security while providing an intuitive user experience.',
  'The app includes features like instant transfers, bill payments, investment tracking, and AI-powered financial insights.',
  'https://example.com',
  'https://github.com/example/banking-app',
  'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=1000&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1600&h=1000&fit=crop&auto=format&h=500'
  ],
  ARRAY['React Native', 'Firebase', 'Node.js', 'Plaid'],
  '{
    "challenge": ["Security concerns", "User adoption", "Regulatory compliance"],
    "solution": ["Multi-factor authentication", "Intuitive onboarding", "Compliance-first architecture"],
    "results": ["Zero security breaches", "85% user retention", "Full regulatory compliance"]
  }'::jsonb,
  'web',
  true,
  2
),
(
  'brand-identity-design',
  'Brand Identity Design',
  'Visual Language System',
  'Complete brand identity redesign including logo, color palette, typography, and comprehensive brand guidelines.',
  'We created a cohesive visual identity that reflects the company values and resonates with their target audience.',
  'The deliverables included a modern logo system, brand guidelines document, marketing templates, and digital assets.',
  NULL,
  NULL,
  'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1600&h=1000&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1600&h=1000&fit=crop'
  ],
  ARRAY['Branding', 'Logo Design', 'Visual Identity', 'Brand Guidelines'],
  '{
    "challenge": ["Outdated brand image", "Inconsistent visuals", "Low brand recognition"],
    "solution": ["Modern logo redesign", "Comprehensive style guide", "Strategic brand positioning"],
    "results": ["300% increase in brand recognition", "Consistent brand across all channels", "Improved customer perception"]
  }'::jsonb,
  'branding',
  true,
  3
),
(
  'dashboard-analytics',
  'Analytics Dashboard',
  'Data Visualization Platform',
  'Real-time analytics dashboard with interactive charts, custom reports, and automated insights.',
  'We built a powerful analytics platform that transforms complex data into actionable insights through beautiful visualizations.',
  'The dashboard features real-time data updates, customizable widgets, export capabilities, and AI-powered anomaly detection.',
  'https://example.com',
  'https://github.com/example/analytics',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=1000&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=1000&fit=crop'
  ],
  ARRAY['React', 'D3.js', 'Python', 'PostgreSQL'],
  '{
    "challenge": ["Data silos", "Slow reporting", "Limited visualization options"],
    "solution": ["Unified data pipeline", "Real-time processing", "Interactive charts"],
    "results": ["50% faster reporting", "Unified data view", "Better decision making"]
  }'::jsonb,
  'web',
  true,
  4
),
(
  'social-media-app',
  'Social Media Platform',
  'Community Building App',
  'A modern social media platform focused on meaningful connections and content quality.',
  'We developed a community-driven platform that prioritizes authentic interactions and high-quality content sharing.',
  'Features include real-time messaging, content moderation tools, analytics for creators, and privacy-focused design.',
  'https://example.com',
  'https://github.com/example/social-app',
  'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=1600&h=1000&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1611162615556-3f8a8e6e5b9a?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1611162615556-3f8a8e6e5b9a?w=1600&h=1000&fit=crop'
  ],
  ARRAY['React Native', 'GraphQL', 'MongoDB', 'WebSockets'],
  '{
    "challenge": ["Toxic content", "User engagement", "Scalability"],
    "solution": ["AI moderation", "Gamification features", "Microservices architecture"],
    "results": ["90% reduction in toxic content", "3x user engagement", "Supports 1M+ users"]
  }'::jsonb,
  'web',
  true,
  5
),
(
  'docmed',
  'DocMed',
  'Healthcare Management Platform',
  'A comprehensive healthcare management system for clinics and hospitals with patient records and appointment scheduling.',
  'We developed a modern healthcare platform that streamlines patient management, appointment scheduling, and medical records.',
  'The system includes telemedicine capabilities, prescription management, insurance integration, and HIPAA-compliant data handling.',
  'https://example.com',
  'https://github.com/example/docmed',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&h=1000&fit=crop',
  ARRAY[
    'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1551076805-e1869033e561?w=1600&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1600&h=1000&fit=crop'
  ],
  ARRAY['React', 'Node.js', 'PostgreSQL', 'HIPAA'],
  '{
    "challenge": ["Paper-based records", "Appointment scheduling issues", "Data security concerns"],
    "solution": ["Digital records system", "Online booking platform", "HIPAA-compliant architecture"],
    "results": ["80% reduction in paperwork", "50% faster appointment booking", "100% HIPAA compliance"]
  }'::jsonb,
  'web',
  true,
  6
)
ON CONFLICT (slug) DO NOTHING;

-- Create teams table
CREATE TABLE IF NOT EXISTS teams (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  image TEXT,
  mission TEXT,
  goals TEXT[],
  expertise TEXT[],
  achievements TEXT[],
  social JSONB,
  published BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trigger for teams table
DROP TRIGGER IF EXISTS update_teams_updated_at ON teams;
CREATE TRIGGER update_teams_updated_at
  BEFORE UPDATE ON teams
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create storage bucket for team images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('teams', 'teams', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'])
ON CONFLICT (id) DO NOTHING;

-- Create index on teams table for better query performance
CREATE INDEX IF NOT EXISTS idx_teams_slug ON teams(slug);
CREATE INDEX IF NOT EXISTS idx_teams_published ON teams(published);
CREATE INDEX IF NOT EXISTS idx_teams_sort_order ON teams(sort_order);

-- Grant necessary permissions for teams table
GRANT ALL ON TABLE teams TO authenticated;
GRANT SELECT ON TABLE teams TO anon;

-- Remove seeded sample team members (optional — run once to clear mock data)
DELETE FROM teams WHERE slug IN (
  'sarah-chen',
  'marcus-johnson',
  'emily-rodriguez',
  'david-park',
  'aisha-patel',
  'alex-thompson'
);

-- Create newsletter_subscriptions table
CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT DEFAULT 'active', -- 'active', 'unsubscribed'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trigger for newsletter_subscriptions table
DROP TRIGGER IF EXISTS update_newsletter_subscriptions_updated_at ON newsletter_subscriptions;
CREATE TRIGGER update_newsletter_subscriptions_updated_at
  BEFORE UPDATE ON newsletter_subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create index on newsletter_subscriptions table
CREATE INDEX IF NOT EXISTS idx_newsletter_subscriptions_email ON newsletter_subscriptions(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscriptions_status ON newsletter_subscriptions(status);

-- Grant necessary permissions for newsletter_subscriptions table
GRANT ALL ON TABLE newsletter_subscriptions TO authenticated;
GRANT USAGE, SELECT ON TABLE newsletter_subscriptions TO anon;
GRANT INSERT ON TABLE newsletter_subscriptions TO anon;

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  service TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new', -- 'new', 'in_progress', 'resolved', 'closed'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trigger for contact_submissions table
DROP TRIGGER IF EXISTS update_contact_submissions_updated_at ON contact_submissions;
CREATE TRIGGER update_contact_submissions_updated_at
  BEFORE UPDATE ON contact_submissions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create index on contact_submissions table
CREATE INDEX IF NOT EXISTS idx_contact_submissions_email ON contact_submissions(email);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions(created_at);

-- Grant necessary permissions for contact_submissions table
GRANT ALL ON TABLE contact_submissions TO authenticated;
GRANT USAGE, SELECT ON TABLE contact_submissions TO anon;
GRANT INSERT ON TABLE contact_submissions TO anon;
