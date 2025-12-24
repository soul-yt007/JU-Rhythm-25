"use client";
import { useEffect, useState } from "react";

const BackgroundAudio = () => {
  const [audio, setAudio] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true); // Auto-play enabled

  useEffect(() => {
    const newAudio = new Audio(
      "https://res.cloudinary.com/dqs6mtdkj/video/upload/v1738929471/Interstellar_Main_Theme_-_Hans_Zimmer_mp3cut.net_oqh2id.mp3"
    ); // Updated audio link
    newAudio.loop = true; // Keep looping
    newAudio.volume = 1; // Adjust volume (0 to 1)
    setAudio(newAudio);

    // Auto-play on mount  
    newAudio.play().catch(() => setIsPlaying(false)); // Handle autoplay restriction  

    return () => newAudio.pause(); // Stop audio on unmount
  }, []);

  // Toggle Play/Pause
  const toggleAudio = () => {
    if (audio) {
      if (isPlaying) {
        audio.pause();
      } else {
        audio.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <button  
      onClick={toggleAudio}  
      className="fixed bottom-4 left-4 bg-purple-600/30 text-white z-50 px-4 py-2 rounded-lg shadow-lg"  
    >
      {isPlaying ? "🔊 Pause" : "🎵 Play"}
    </button>
  );
};

export default BackgroundAudio;
