import React, { useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { usePlayerStore } from '../stores/usePlayerStore';
import { sampleSongs } from '../data/songs';
import { Song } from '../types';

export default function MusicList() {
  const { currentSong, isPlaying, setCurrentSong, setIsPlaying, queue, clearQueue, addToQueue } = usePlayerStore();

  useEffect(() => {
    if (queue.length === 0) {
      clearQueue();
      sampleSongs.forEach(song => addToQueue(song));
    }
  }, [queue.length, clearQueue, addToQueue]);

  const handlePlaySong = (song: Song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
    }
  };

  const isCurrentSong = (song: Song) => currentSong?.id === song.id;

  return (
    <div className="grid grid-cols-1 gap-4">
      {sampleSongs.map((song, index) => (
        <div
          key={song.id}
          className={`group flex items-center gap-4 p-4 rounded-lg transition-all cursor-pointer ${
            isCurrentSong(song)
              ? 'bg-purple-600/20 border border-purple-600/50'
              : 'bg-zinc-800/50 hover:bg-zinc-800 border border-transparent'
          }`}
          onClick={() => handlePlaySong(song)}
        >
          {/* Index/Play Button */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            {isCurrentSong(song) && isPlaying ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <Pause className="w-6 h-6 text-white" fill="currentColor" />
              </div>
            ) : (
              <>
                <span className={`text-neutral-400 group-hover:hidden ${isCurrentSong(song) ? 'hidden' : ''}`}>
                  {index + 1}
                </span>
                <Play className={`w-6 h-6 text-white ${isCurrentSong(song) ? '' : 'hidden group-hover:block'}`} fill="currentColor" />
              </>
            )}
          </div>

          {/* Album Art */}
          <img
            src={song.imageSrc}
            alt={song.title}
            className="w-16 h-16 rounded-md object-cover"
          />

          {/* Song Info */}
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold truncate ${isCurrentSong(song) ? 'text-purple-400' : 'text-white'}`}>
              {song.title}
            </h3>
            <p className="text-sm text-neutral-400 truncate">{song.artist}</p>
          </div>

          {/* Duration Placeholder */}
          <div className="text-sm text-neutral-400">
            3:45
          </div>
        </div>
      ))}
    </div>
  );
}
