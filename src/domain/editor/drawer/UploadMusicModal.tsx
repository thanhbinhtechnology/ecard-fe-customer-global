'use client';

import { useState, useRef } from 'react';

const MAX_AUDIO_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_AUDIO_MIME_TYPES = new Set([
  'audio/mpeg',
  'audio/mp3',
  'audio/mp4',
  'video/mp4',
  'audio/wav',
  'audio/x-wav',
  'audio/wave',
  'audio/ogg',
]);
const ALLOWED_AUDIO_EXTENSIONS = ['.mp3', '.mp4', '.wav', '.ogg'];

interface UploadMusicModalProps {
  onClose: () => void;
  onUpload: (songName: string, file: File) => Promise<void>;
}

export function UploadMusicModal({ onClose, onUpload }: UploadMusicModalProps) {
  const [songName, setSongName] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAudioFile = (file: File): string | null => {
    const fileName = (file.name || '').toLowerCase();
    const hasAllowedExtension = ALLOWED_AUDIO_EXTENSIONS.some((ext) => fileName.endsWith(ext));
    const hasAllowedMime = ALLOWED_AUDIO_MIME_TYPES.has(file.type);

    if (!hasAllowedMime && !hasAllowedExtension) {
      return 'Chỉ hỗ trợ file MP3, MP4, WAV, OGG.';
    }

    if (file.size > MAX_AUDIO_FILE_SIZE) {
      return 'Kích thước file tối đa là 10MB.';
    }

    return null;
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validationError = validateAudioFile(file);
      if (validationError) {
        setSelectedFile(null);
        setError(validationError);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        return;
      }
      setError('');
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    // Validate inputs
    if (!songName.trim()) {
      setError('Vui lòng nhập tên bài hát');
      return;
    }
    if (!selectedFile) {
      setError('Vui lòng chọn file nhạc');
      return;
    }

    const validationError = validateAudioFile(selectedFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setIsUploading(true);
      await onUpload(songName.trim(), selectedFile);
      setSongName('');
      setSelectedFile(null);
      setError('');
    } catch (e) {
      setError('Lỗi khi upload bài hát. Vui lòng thử lại.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-96 max-h-96 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Tải bài hát từ máy</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-4">
          {/* Song Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tên bài hát
            </label>
            <input
              type="text"
              value={songName}
              onChange={(e) => {
                setSongName(e.target.value);
                if (error.includes('Tên bài hát')) setError('');
              }}
              disabled={isUploading}
              placeholder="Nhập tên bài hát..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              File nhạc
            </label>
            <div
              onClick={() => !isUploading && fileInputRef.current?.click()}
              className={`border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 transition-colors ${
                isUploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".mp3,.mp4,.wav,.ogg,audio/mpeg,audio/mp4,audio/wav,audio/ogg,video/mp4"
                onChange={handleFileSelect}
                disabled={isUploading}
                className="hidden"
              />
              {selectedFile ? (
                <div className="space-y-2">
                  <span className="material-symbols-outlined text-4xl text-green-500 block">
                    check_circle
                  </span>
                  <p className="text-sm font-medium text-gray-800">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <span className="material-symbols-outlined text-4xl text-gray-400 block">
                    upload_file
                  </span>
                  <p className="text-sm font-medium text-gray-600">Chọn file MP3, MP4, WAV hoặc OGG</p>
                  <p className="text-xs text-gray-500">Dung lượng tối đa 10MB</p>
                </div>
              )}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-2 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-2 p-4 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            disabled={isUploading}
            className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Hủy
          </button>
          <button
            onClick={handleUpload}
            disabled={isUploading}
            className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Upload
          </button>
        </div>
      </div>
    </div>
  );
}
