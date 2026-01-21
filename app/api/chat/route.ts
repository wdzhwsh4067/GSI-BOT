import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || 'http://153.104.47.74';
const AUTH_TOKEN = process.env.API_AUTH_TOKEN || 'app-1w1AOVAXClrgitD4nJeltVRb';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { upload_file_id, query = 'analyst', user = 'abc-123' } = body;

    if (!upload_file_id) {
      return NextResponse.json(
        { error: 'upload_file_id is required' },
        { status: 400 }
      );
    }

    // Prepare request body for external API
    const requestBody = {
      inputs: {},
      query: query,
      response_mode: 'blocking',
      conversation_id: '',
      user: user,
      files: [
        {
          type: 'image',
          transfer_method: 'local_file',
          upload_file_id: upload_file_id,
        },
      ],
    };

    // Call external chat API
    const response = await fetch(`${API_BASE_URL}/v1/chat-messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AUTH_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Chat API error:', errorText);
      return NextResponse.json(
        { error: 'Chat failed', details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
