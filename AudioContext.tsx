import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';

export interface AlbumTrack {
  id: string;
  title: string;
  subtitle: string;
  subtitleAr: string;
  cover: string;
  src: string;
  albumLabel: string;
  albumLabelAr: string;
}

export const ALBUM_TRACKS: AlbumTrack[] = [
  {
    id: 'album-one',
    title: "We're the Heartbeat of Your Name",
    subtitle: 'Medestra · Album One',
    subtitleAr: 'ميديسترا · الألبوم الأول',
    cover: '/photos/album%20ONE.webp',
    src: '/voice/Medestra%20song.mp3',
    albumLabel: 'Album 01',
    albumLabelAr: 'الألبوم ١',
  },
  {
    id: 'album-two',
    title: 'One Heart',
    subtitle: 'Medestra · Album Two',
    subtitleAr: 'ميديسترا · الألبوم الثاني',
    cover: '/photos/album%20TOW.webp',
    src: '/voice/album%20Two.m4a',
    albumLabel: 'Album 02',
    albumLabelAr: 'الألبوم ٢',
  },
];

interface AudioContextType {
  tracks: AlbumTrack[];
  currentTrackIndex: number;
  currentTrack: AlbumTrack;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (index: number, autoPlay?: boolean) => void;
  setVolume: (vol: number) => void;
  stepVolume: (delta: number) => void;
  seek: (time: number) => void;
  toggleMute: () => void;
}

const COURSE_PATHS = ['/meta-ads-master', '/meta-ads-manager', '/pharmacy-sales', '/academy'];
const DEFAULT_VOLUME = 0.55;

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastNonZeroVolumeRef = useRef(DEFAULT_VOLUME);
  const isPlayingRef = useRef(false);
  const trackIndexRef = useRef(0);
  const location = useLocation();

  const currentTrack = ALBUM_TRACKS[currentTrackIndex] || ALBUM_TRACKS[0];
  const isMuted = !isPlaying || volume === 0;

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    trackIndexRef.current = currentTrackIndex;
  }, [currentTrackIndex]);

  // Initialize a single persistent Audio element (strictly NO auto-play)
  useEffect(() => {
    const audio = new Audio(ALBUM_TRACKS[0].src);
    audio.preload = 'metadata';
    audio.loop = false;
    audio.volume = DEFAULT_VOLUME;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      // Smoothly advance to the next album track when current track finishes
      const nextIdx = (trackIndexRef.current + 1) % ALBUM_TRACKS.length;
      trackIndexRef.current = nextIdx;
      setCurrentTrackIndex(nextIdx);
      setCurrentTime(0);
      setDuration(0);
      audio.src = ALBUM_TRACKS[nextIdx].src;
      audio.load();
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('durationchange', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('durationchange', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audioRef.current = null;
    };
  }, []);

  // Automatically pause if visitor enters a course video page so lectures aren't interrupted
  useEffect(() => {
    const isCoursePage = COURSE_PATHS.some((path) => location.pathname.includes(path));
    if (isCoursePage && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
  }, [location.pathname]);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, Math.round(vol * 100) / 100));
    setVolumeState(clamped);
    if (clamped > 0) {
      lastNonZeroVolumeRef.current = clamped;
    }
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  const stepVolume = useCallback((delta: number) => {
    setVolumeState((prev) => {
      const next = Math.max(0, Math.min(1, Math.round((prev + delta) * 100) / 100));
      if (next > 0) {
        lastNonZeroVolumeRef.current = next;
      }
      if (audioRef.current) {
        audioRef.current.volume = next;
      }
      return next;
    });
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.volume === 0) {
      const restored = lastNonZeroVolumeRef.current || DEFAULT_VOLUME;
      audio.volume = restored;
      setVolumeState(restored);
    }
    audio.play().catch((error) => {
      console.log('Audio playback requires user interaction:', error);
    });
  }, []);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      play();
    } else {
      audio.pause();
    }
  }, [play]);

  const selectTrack = useCallback((index: number, autoPlay?: boolean) => {
    const normalized = ((index % ALBUM_TRACKS.length) + ALBUM_TRACKS.length) % ALBUM_TRACKS.length;
    const audio = audioRef.current;
    const shouldResume = autoPlay !== undefined ? autoPlay : isPlayingRef.current;

    trackIndexRef.current = normalized;
    setCurrentTrackIndex(normalized);
    setCurrentTime(0);
    setDuration(0);

    if (!audio) return;
    audio.pause();
    audio.src = ALBUM_TRACKS[normalized].src;
    audio.currentTime = 0;
    audio.load();

    if (shouldResume) {
      if (audio.volume === 0) {
        const restored = lastNonZeroVolumeRef.current || DEFAULT_VOLUME;
        audio.volume = restored;
        setVolumeState(restored);
      }
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      setIsPlaying(false);
    }
  }, []);

  const nextTrack = useCallback(() => {
    selectTrack(trackIndexRef.current + 1);
  }, [selectTrack]);

  const prevTrack = useCallback(() => {
    selectTrack(trackIndexRef.current - 1);
  }, [selectTrack]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const clamped = Math.max(0, Math.min(audio.duration, time));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  // Backward-compatible toggle for Navbar audio icon (opt-in play / pause)
  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused && audio.volume > 0) {
      audio.pause();
    } else {
      play();
    }
  }, [play]);

  return (
    <AudioContext.Provider
      value={{
        tracks: ALBUM_TRACKS,
        currentTrackIndex,
        currentTrack,
        isPlaying,
        isMuted,
        volume,
        currentTime,
        duration,
        play,
        pause,
        togglePlay,
        nextTrack,
        prevTrack,
        selectTrack,
        setVolume,
        stepVolume,
        seek,
        toggleMute,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
