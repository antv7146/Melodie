
import React from 'react';
import Header from './components/Header';
import MusicList from './components/MusicList';
import Player from './components/Player';
import ToastProvider from './providers/ToastProvider';
import AuthModal from './components/AuthModal';
import UploadModal from './components/UploadModal';

function App() {
  return (
    <ToastProvider>
      <AuthModal />
      <UploadModal />
      <div className="relative h-full w-full overflow-hidden overflow-y-auto rounded-lg bg-zinc-900">
        <Header />
        <div className="mt-2 mb-28 px-6">
          <div className="mb-7">
            <h1 className="text-3xl font-semibold text-white">Welcome to Melodie</h1>
            <p className="text-neutral-400 text-sm mt-2">Listen to the latest hits, all in one place.</p>
          </div>
          <MusicList />
        </div>
      </div>
      <Player />
    </ToastProvider>
  );
}

export default App;