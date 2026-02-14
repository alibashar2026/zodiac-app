import React, { createContext, useState, useContext, useEffect } from 'react';
import { Audio } from 'expo-av';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface MusicContextType {
  isPlaying: boolean;
  toggleMusic: () => Promise<void>;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    loadMusicPreference();
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  const loadMusicPreference = async () => {
    try {
      const musicEnabled = await AsyncStorage.getItem('musicEnabled');
      if (musicEnabled === 'true') {
        await playMusic();
      }
    } catch (error) {
      console.error('Error loading music preference:', error);
    }
  };

  const playMusic = async () => {
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
        shouldDuckAndroid: true,
      });

      // Using a relaxing meditation music URL
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
        { shouldPlay: true, isLooping: true, volume: 0.3 }
      );
      
      setSound(newSound);
      setIsPlaying(true);
      await AsyncStorage.setItem('musicEnabled', 'true');
    } catch (error) {
      console.error('Error playing music:', error);
    }
  };

  const stopMusic = async () => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
        setSound(null);
      }
      setIsPlaying(false);
      await AsyncStorage.setItem('musicEnabled', 'false');
    } catch (error) {
      console.error('Error stopping music:', error);
    }
  };

  const toggleMusic = async () => {
    if (isPlaying) {
      await stopMusic();
    } else {
      await playMusic();
    }
  };

  return (
    <MusicContext.Provider value={{ isPlaying, toggleMusic }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (context === undefined) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};
