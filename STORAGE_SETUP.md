# Supabase Storage Setup for Project Images

This document explains how to set up Supabase storage for storing project images (logos, cover images, and screenshots).

## Overview

The application uses a Supabase storage bucket named `projects` to store all project-related images. The storage structure is organized by project ID:

```
projects/
├── {project-id}/
│   ├── logo/
│   │   └── logo.{ext}
│   ├── cover/
│   │   └── cover.{ext}
│   └── screenshots/
│       ├── 0/
│       │   └── screenshot.{ext}
│       ├── 1/
│       │   └── screenshot.{ext}
│       └── ...
```

## Setup Instructions

### 1. Create the Storage Bucket

1. Go to your Supabase project dashboard
2. Navigate to **Storage** in the left sidebar
3. Click **"New bucket"**
4. Name the bucket: `projects`
5. Make the bucket **Public** (required for public image access)
6. Click **"Create bucket"**

### 2. Configure Bucket Policies

#### Public Access Policy

Since the bucket is public, you need to configure the RLS (Row Level Security) policies:

1. Go to the **Storage** section
2. Click on the `projects` bucket
3. Go to **Policies** tab
4. Add a new policy for **SELECT** operations:
   - Name: `Public Read Access`
   - Allowed operation: `SELECT`
   - Target roles: `anon`, `authenticated`
   - Policy definition: `true`

#### Upload Policy (Optional)

If you want to allow authenticated users to upload directly from the frontend:

1. Add a new policy for **INSERT** operations:
   - Name: `Authenticated Upload Access`
   - Allowed operation: `INSERT`
   - Target roles: `authenticated`
   - Policy definition: `auth.role() = 'authenticated'`

### 3. Environment Variables

Ensure your environment variables are set in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## API Endpoints

The API server provides the following endpoints for file uploads:

### Upload Logo
```
POST /api/upload/logo/:projectId
Content-Type: multipart/form-data
Body: file (image file)
```

### Upload Cover Image
```
POST /api/upload/cover/:projectId
Content-Type: multipart/form-data
Body: file (image file)
```

### Upload Single Screenshot
```
POST /api/upload/screenshot/:projectId/:index
Content-Type: multipart/form-data
Body: file (image file)
```

### Upload Multiple Screenshots
```
POST /api/upload/screenshots/:projectId
Content-Type: multipart/form-data
Body: files[] (array of image files, max 20)
```

### Delete All Project Files
```
DELETE /api/upload/:projectId
```

## Frontend Usage

The `storageService.ts` provides helper functions for uploading images:

```typescript
import { uploadProjectLogo, uploadProjectCover, uploadProjectScreenshots } from '@/services/storageService';

// Upload logo
const logoResult = await uploadProjectLogo('project-id', file);

// Upload cover
const coverResult = await uploadProjectCover('project-id', file);

// Upload screenshots
const screenshotResults = await uploadProjectScreenshots('project-id', [file1, file2, file3]);
```

## File Size Limits

- Maximum file size: 10MB per file
- Maximum screenshots per project: 20
- Allowed file types: Images only (JPEG, PNG, GIF, WebP, etc.)

## Storage Path Helpers

The `STORAGE_PATHS` constant in `types.ts` provides helper functions for generating storage paths:

```typescript
import { STORAGE_PATHS } from '@/lib/supabase/types';

const logoPath = STORAGE_PATHS.logo('project-id', 'logo.png');
// Returns: 'projects/project-id/logo/logo.png'

const coverPath = STORAGE_PATHS.cover('project-id', 'cover.jpg');
// Returns: 'projects/project-id/cover/cover.jpg'

const screenshotPath = STORAGE_PATHS.screenshot('project-id', 0, 'screenshot.jpg');
// Returns: 'projects/project-id/screenshots/0/screenshot.jpg'
```

## Public URLs

All uploaded files are publicly accessible via Supabase's public URL format:

```
https://your-project.supabase.co/storage/v1/object/public/projects/{project-id}/{type}/{filename}
```

The API endpoints return the public URL directly in the response, so you don't need to construct URLs manually.
