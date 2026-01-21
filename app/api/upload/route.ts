import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || 'http://153.104.47.74';
const AUTH_TOKEN = process.env.API_AUTH_TOKEN || 'app-1w1AOVAXClrgitD4nJeltVRb';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const user = formData.get('user') as string || 'abc-123';

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Create form data for the external API
    const externalFormData = new FormData();
    externalFormData.append('file', file);
    externalFormData.append('user', user);

    // Call external upload API
    const response = await fetch(`${API_BASE_URL}/v1/files/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AUTH_TOKEN}`,
      },
      body: externalFormData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Upload API error:', errorText);
      return NextResponse.json(
        { error: 'Upload failed', details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
