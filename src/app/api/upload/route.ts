
'use server';

import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

export async function POST(request: NextRequest) {
  const data = await request.formData();
  const file: File | null = data.get('file') as unknown as File;

  if (!file) {
    return NextResponse.json({ success: false, error: 'No file provided.' }, { status: 400 });
  }

  if (!file.type.startsWith('image/')) {
    return NextResponse.json({ success: false, error: 'File is not an image.' }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadsDir = join(process.cwd(), 'public/uploads');

  // Ensure the uploads directory exists
  if (!existsSync(uploadsDir)) {
    try {
      await mkdir(uploadsDir, { recursive: true });
    } catch (error) {
      console.error('Error creating uploads directory:', error);
      return NextResponse.json({ success: false, error: 'Failed to create upload directory on server.' }, { status: 500 });
    }
  }

  const filename = `${Date.now()}-${file.name.replace(/\s/g, '_')}`;
  const path = join(uploadsDir, filename);

  try {
    await writeFile(path, buffer);
    console.log(`File uploaded to: ${path}`);
    const publicUrl = `/uploads/${filename}`;
    return NextResponse.json({ success: true, url: publicUrl });
  } catch (error) {
    console.error('Error saving file:', error);
    return NextResponse.json({ success: false, error: 'Failed to save file on server.' }, { status: 500 });
  }
}
