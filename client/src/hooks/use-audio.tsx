import { useState, useRef, useCallback } from "react";
import { AppSettings } from "@shared/schema";

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playAudio = useCallback((audioUrl: string, settings: AppSettings) => {
    if (!settings.audioEnabled) return;

    try {
      // Stop current audio if playing
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }

      // Create new audio instance
      const audio = new Audio(audioUrl);
      audio.volume = settings.volume / 100;
      audioRef.current = audio;

      audio.addEventListener('loadstart', () => setIsPlaying(true));
      audio.addEventListener('ended', () => setIsPlaying(false));
      audio.addEventListener('error', () => {
        setIsPlaying(false);
        console.error('Audio playback failed');
      });

      audio.play().catch(error => {
        setIsPlaying(false);
        console.error('Audio playback failed:', error);
      });
    } catch (error) {
      console.error('Audio initialization failed:', error);
      setIsPlaying(false);
    }
  }, []);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, []);

  return {
    isPlaying,
    playAudio,
    stopAudio,
  };
}
