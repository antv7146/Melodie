import React from 'react';
import { Music, Upload, LogIn, LogOut, User } from 'lucide-react';
import { useAuthStore } from '../stores/useAuthStore';
import { useUploadStore } from '../stores/useUploadStore';

export default function Header() {
  const { isAuthenticated, user, openAuthModal, logout } = useAuthStore();
  const { openUploadModal } = useUploadStore();

  return (
    <header className="sticky top-0 z-40 bg-zinc-900/95 backdrop-blur supports-[backdrop-filter]:bg-zinc-900/60 border-b border-zinc-800">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Music className="w-8 h-8 text-purple-500" />
          <h1 className="text-2xl font-bold text-white">Melodie</h1>
        </div>
        
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <button
                onClick={openUploadModal}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span>Upload</span>
              </button>
              
              <div className="flex items-center gap-3 px-4 py-2 bg-zinc-800 rounded-lg">
                <User className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-white">{user?.name}</span>
              </div>
              
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <button
              onClick={openAuthModal}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
