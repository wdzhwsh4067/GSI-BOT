'use client';

import { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';

type Status = 'idle' | 'uploading' | 'analyzing' | 'error';

export default function Home() {
  const [status, setStatus] = useState<Status>('idle');
  const [answer, setAnswer] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [uploadFileId, setUploadFileId] = useState<string>('');
  const [isIgnoreRisk, setIsIgnoreRisk] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File | null, queryType: 'analyst' | 'ignore risk' = 'analyst') => {
    if (!file) return;

    setStatus('uploading');
    setError('');
    setIsIgnoreRisk(queryType === 'ignore risk');

    try {
      // Step 1: Upload file
      const formData = new FormData();
      formData.append('file', file);
      formData.append('user', 'abc-123');

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const uploadData = await uploadResponse.json();
      const fileId = uploadData.id;
      setUploadFileId(fileId);

      // Step 2: Analyze image
      setStatus('analyzing');
      const chatResponse = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          upload_file_id: fileId,
          query: queryType,
        }),
      });

      if (!chatResponse.ok) {
        const errorData = await chatResponse.json();
        throw new Error(errorData.error || 'Analysis failed');
      }

      const chatData = await chatResponse.json();
      setAnswer(chatData.answer || 'No answer received');
      setStatus('idle');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      console.error('Error:', err);
    }
  };

  const handleCameraClick = () => {
    if (cameraInputRef.current) {
      cameraInputRef.current.click();
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>, queryType: 'analyst' | 'ignore risk' = 'analyst') => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file, queryType);
    }
    // Reset input so the same file can be selected again
    e.target.value = '';
  };

  const handleRetakeIgnoreRisk = () => {
    if (cameraInputRef.current) {
      cameraInputRef.current.click();
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-gray-800">
          GSI-BOT
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Green Stormwater Infrastructure Maintenance Assistant
        </p>

        {/* Main Camera Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={handleCameraClick}
            disabled={status === 'uploading' || status === 'analyzing'}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 flex items-center gap-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {status === 'idle' ? '拍照并分析' : status === 'uploading' ? '上传中...' : status === 'analyzing' ? '分析中...' : '拍照并分析'}
          </button>
        </div>

        {/* Hidden file inputs */}
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleFileInputChange(e, isIgnoreRisk ? 'ignore risk' : 'analyst')}
        />

        {/* Status Messages */}
        {status === 'uploading' && (
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-700 font-medium">📤 Uploading...</p>
          </div>
        )}

        {status === 'analyzing' && (
          <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-700 font-medium">🔍 Analyzing...</p>
          </div>
        )}

        {status === 'error' && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 font-medium">❌ Error: {error}</p>
          </div>
        )}

        {/* Upload File ID (for debugging) */}
        {uploadFileId && (
          <div className="mb-4 p-2 bg-gray-50 border border-gray-200 rounded text-sm">
            <span className="text-gray-600">Upload File ID: </span>
            <span className="font-mono text-gray-800">{uploadFileId}</span>
          </div>
        )}

        {/* Answer Display Area */}
        {answer && (
          <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">分析结果:</h2>
            <div className="prose prose-sm max-w-none">
              <ReactMarkdown className="text-gray-700">{answer}</ReactMarkdown>
            </div>
          </div>
        )}

        {/* Retake with Ignore Risk Button (bottom right) */}
        {answer && (
          <div className="fixed bottom-4 right-4">
            <button
              onClick={handleRetakeIgnoreRisk}
              disabled={status === 'uploading' || status === 'analyzing'}
              className="bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-colors duration-200 flex items-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              重新拍照（ignore risk）
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
