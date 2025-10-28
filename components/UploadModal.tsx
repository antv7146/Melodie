import React, { useState } from 'react';
import { X, Upload as UploadIcon, Music } from 'lucide-react';
import { useUploadStore } from '../stores/useUploadStore';
import { useToast } from '../providers/ToastProvider';

export default function UploadModal() {
  const { isUploadModalOpen, closeUploadModal, isUploading, uploadProgress, setUploading, setUploadProgress } = useUploadStore();
  const { showToast } = useToast();
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  if (!isUploadModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !artist || !audioFile) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          showToast('Song uploaded successfully!', 'success');
          setTitle('');
          setArtist('');
          setAudioFile(null);
          setImageFile(null);
          closeUploadModal();
          return 0;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('audio/')) {
      setAudioFile(file);
    } else {
      showToast('Please select a valid audio file', 'error');
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
    } else {
      showToast('Please select a valid image file', 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-zinc-900 rounded-lg p-6 w-full max-w-md border border-zinc-800">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Upload Music</h2>
          <button
            onClick={closeUploadModal}
            disabled={isUploading}
            className="text-neutral-400 hover:text-white transition disabled:opacity-50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-neutral-300 mb-2">
              Song Title *
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter song title"
              disabled={isUploading}
              className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500 transition disabled:opacity-50"
            />
          </div>

          <div>
            <label htmlFor="artist" className="block text-sm font-medium text-neutral-300 mb-2">
              Artist Name *
            </label>
            <input
              id="artist"
              type="text"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              placeholder="Enter artist name"
              disabled={isUploading}
              className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500 transition disabled:opacity-50"
            />
          </div>

          <div>
            <label htmlFor="audio" className="block text-sm font-medium text-neutral-300 mb-2">
              Audio File * (MP3, WAV, etc.)
            </label>
            <div className="relative">
              <input
                id="audio"
                type="file"
                accept="audio/*"
                onChange={handleAudioChange}
                disabled={isUploading}
                className="hidden"
              />
              <label
                htmlFor="audio"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-neutral-400 hover:text-white hover:border-purple-500 cursor-pointer transition disabled:opacity-50"
              >
                <Music className="w-5 h-5" />
                <span>{audioFile ? audioFile.name : 'Choose audio file'}</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-neutral-300 mb-2">
              Cover Image (Optional)
            </label>
            <div className="relative">
              <input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={isUploading}
                className="hidden"
              />
              <label
                htmlFor="image"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-neutral-400 hover:text-white hover:border-purple-500 cursor-pointer transition disabled:opacity-50"
              >
                <UploadIcon className="w-5 h-5" />
                <span>{imageFile ? imageFile.name : 'Choose cover image'}</span>
              </label>
            </div>
          </div>

          {isUploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-neutral-400">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-600 transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isUploading}
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition"
          >
            {isUploading ? 'Uploading...' : 'Upload Song'}
          </button>
        </form>

        <p className="mt-4 text-sm text-neutral-400 text-center">
          Demo: Upload simulation only (files not actually stored)
        </p>
      </div>
    </div>
  );
}
