import { createClient } from '@supabase/supabase-js';
import { STORAGE_BUCKET, STORAGE_PATHS } from '@/lib/supabase/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface UploadResult {
  path: string;
  url: string;
  error?: string;
}

export interface UploadOptions {
  upsert?: boolean;
  contentType?: string;
}

/**
 * Upload a file to Supabase storage
 */
async function uploadFile(
  bucket: string,
  path: string,
  file: File,
  options: UploadOptions = {}
): Promise<UploadResult> {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      upsert: options.upsert ?? true,
      contentType: options.contentType ?? file.type,
    });

  if (error) {
    return { path: '', url: '', error: error.message };
  }

  const { data: urlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(data.path);

  return {
    path: data.path,
    url: urlData.publicUrl,
  };
}

/**
 * Upload project logo to storage
 */
export async function uploadProjectLogo(
  projectId: string,
  file: File,
  options?: UploadOptions
): Promise<UploadResult> {
  const extension = file.name.split('.').pop() || 'png';
  const filename = `logo.${extension}`;
  const path = STORAGE_PATHS.logo(projectId, filename);
  
  return uploadFile(STORAGE_BUCKET, path, file, options);
}

/**
 * Upload project cover image to storage
 */
export async function uploadProjectCover(
  projectId: string,
  file: File,
  options?: UploadOptions
): Promise<UploadResult> {
  const extension = file.name.split('.').pop() || 'jpg';
  const filename = `cover.${extension}`;
  const path = STORAGE_PATHS.cover(projectId, filename);
  
  return uploadFile(STORAGE_BUCKET, path, file, options);
}

/**
 * Upload project screenshot to storage
 */
export async function uploadProjectScreenshot(
  projectId: string,
  index: number,
  file: File,
  options?: UploadOptions
): Promise<UploadResult> {
  const extension = file.name.split('.').pop() || 'jpg';
  const filename = `screenshot.${extension}`;
  const path = STORAGE_PATHS.screenshot(projectId, index, filename);
  
  return uploadFile(STORAGE_BUCKET, path, file, options);
}

/**
 * Upload multiple screenshots at once
 */
export async function uploadProjectScreenshots(
  projectId: string,
  files: File[],
  options?: UploadOptions
): Promise<UploadResult[]> {
  const uploadPromises = files.map((file, index) =>
    uploadProjectScreenshot(projectId, index, file, options)
  );
  
  return Promise.all(uploadPromises);
}

/**
 * Delete a file from storage
 */
export async function deleteFile(bucket: string, path: string): Promise<{ error?: string }> {
  const { error } = await supabase.storage.from(bucket).remove([path]);
  
  if (error) {
    return { error: error.message };
  }
  
  return {};
}

/**
 * Delete all files for a project
 */
export async function deleteProjectFiles(projectId: string): Promise<{ error?: string }> {
  const folderPath = STORAGE_PATHS.projectFolder(projectId);
  
  // List all files in the project folder
  const { data: files, error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .list(folderPath, { limit: 100 });
  
  if (error) {
    return { error: error.message };
  }
  
  if (!files || files.length === 0) {
    return {};
  }
  
  // Delete all files
  const paths = files.map(file => `${folderPath}/${file.name}`);
  const { error: deleteError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .remove(paths);
  
  if (deleteError) {
    return { error: deleteError.message };
  }
  
  return {};
}

/**
 * Get public URL for a file
 */
export function getPublicUrl(path: string): string {
  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
