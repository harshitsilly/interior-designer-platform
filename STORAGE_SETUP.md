# Supabase Storage Setup for Voice Memos and Photos

## Overview
This implementation adds Supabase Storage for uploading and storing voice memos and progress photos instead of using base64 data URLs.

## Changes Made

### 1. Dependencies
- Installed `@supabase/supabase-js` package

### 2. Supabase Client Configuration
- Created `src/lib/supabase.ts` - Supabase client initialization

### 3. API Endpoints
- Created `src/app/api/upload/route.ts` - Handles file uploads to Supabase Storage

### 4. Updated Components
- **worker-home.tsx**: Updated to upload voice recordings and photos to Supabase
- **voice-memo.tsx**: Updated to upload voice memos via the upload API
- **media-upload.tsx**: Updated to support configurable bucket and upload
- **worker-end-day.tsx**: Already using the upload API (no changes needed)

## Required Environment Variables

Add these to your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Supabase Storage Buckets

Create the following storage buckets in your Supabase project:

### 1. `voice-memos`
- For audio files (webm, mp3, wav, etc.)
- Public read access recommended
- Upload size limit: 25MB (adjust as needed)

### 2. `progress-photos`
- For image and video files (png, jpg, jpeg, gif, webp, mp4, mov, webm)
- Public read access recommended
- Upload size limit: 50MB (adjust as needed)

### Bucket Setup Steps:

1. Go to your Supabase dashboard
2. Navigate to **Storage** → **Buckets**
3. Click **Create bucket**
4. Create bucket with name `voice-memos`
5. Set **Public bucket** toggle to **ON** (or configure RLS policies)
6. Repeat for `progress-photos` bucket

### Optional: Row Level Security (RLS)

If you want to restrict access, you can add RLS policies. For public read access:

```sql
-- Allow public to read files
CREATE POLICY "Public can read voice memos"
ON storage.objects FOR SELECT
USING ( bucket_id = 'voice-memos' );

CREATE POLICY "Public can read progress photos"
ON storage.objects FOR SELECT
USING ( bucket_id = 'progress-photos' );
```

## API Endpoint

### POST `/api/upload`
Uploads a file to Supabase Storage.

**Request:**
- Content-Type: `multipart/form-data`
- Body:
  - `file`: File to upload
  - `bucket`: Target bucket name (`voice-memos` or `progress-photos`)

**Response:**
```json
{
  "data": {
    "url": "https://your-project.supabase.co/storage/v1/object/public/voice-memos/123-audio.webm",
    "path": "123-audio.webm"
  }
}
```

**Authentication:** Requires valid session (uses `requireSessionUser()`)

## Database Schema

The existing `ProgressUpdate` model already supports `mediaUrl` as a string, so no database changes are needed.

```prisma
model ProgressUpdate {
  id              String    @id @default(cuid())
  projectId       String
  workOrderId     String?
  authorId        String
  message         String
  percentComplete Int?
  mediaUrl        String?  // Stores Supabase Storage URL
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  ...
}
```

## Testing

1. Start the development server: `npm run dev`
2. Log in as a labor user
3. Navigate to work order detail
4. Record a voice memo and verify it uploads
5. Upload progress photos and verify they upload
6. Complete work order and verify progress updates have URLs

## Troubleshooting

### Upload fails with "Failed to upload file"
- Check that Supabase credentials are correctly set in `.env.local`
- Verify storage buckets exist in Supabase
- Check browser console for detailed error messages

### Files not publicly accessible
- Ensure buckets are set to **Public** in Supabase Storage settings
- Or configure appropriate RLS policies

### Authentication errors
- The upload API requires a valid session
- Ensure user is logged in before attempting uploads

## Migration from Base64

The old base64 data URLs are no longer used. All new uploads will go to Supabase Storage. Existing data with base64 URLs will continue to work but consider migrating them to Supabase Storage for consistency.
