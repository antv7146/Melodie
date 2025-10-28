import { create } from 'zustand';

interface UploadState {
  isUploadModalOpen: boolean;
  isUploading: boolean;
  uploadProgress: number;
  openUploadModal: () => void;
  closeUploadModal: () => void;
  setUploading: (isUploading: boolean) => void;
  setUploadProgress: (progress: number) => void;
}

export const useUploadStore = create<UploadState>((set) => ({
  isUploadModalOpen: false,
  isUploading: false,
  uploadProgress: 0,
  
  openUploadModal: () => set({ isUploadModalOpen: true }),
  
  closeUploadModal: () => set({ isUploadModalOpen: false, uploadProgress: 0 }),
  
  setUploading: (isUploading) => set({ isUploading }),
  
  setUploadProgress: (progress) => set({ uploadProgress: Math.max(0, Math.min(100, progress)) }),
}));
