import { useEffect, useRef, useState } from "react";
import './music.css'

function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [curretMusicTrack, setCurrentMusicTrack] = useState(0);
  const [trackProgress, setTrackProgress] = useState(0);

  const tracks = [
    {
      title: "Track 1",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 2",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 3",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 4",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 5",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 6",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 7",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 8",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 9",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 10",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 11",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Track 12",
      source: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
      image: "https://via.placeholder.com/150",
    },
  ];

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setTrackProgress(
          (audioRef.current.currentTime / audioRef.current.duration) * 100,
        );
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  function handlePauseAndPlay() {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  }

  function handleSkipTrack(getDirection) {
    if (getDirection === "forward") {
      setCurrentMusicTrack((prevTrack) => (prevTrack + 1) % tracks.length);
    } else if (getDirection === "backward") {
      setCurrentMusicTrack(
        (prevTrack) => (prevTrack - 1 + tracks.length) % tracks.length,
      );
    }

    setTrackProgress(0);
  }

  return (
    <div className="music-player">
      <h1>Music Player</h1>
      <h2>{tracks[curretMusicTrack].title}</h2>
      <img
        src={tracks[curretMusicTrack].image}
        alt={tracks[curretMusicTrack].title}
      />
      <audio ref={audioRef} src={tracks[curretMusicTrack].source} />
      <div className="progress-bar">
        <div
          className="progress"
          style={{
            width: `${trackProgress}%`,
            background: isPlaying ? "#3498db" : "#a43636",
            height: "15px",
          }}
        ></div>
      </div>
      <div className="track-controls">
        <button onClick={() => handleSkipTrack("backward")}>Backward</button>
        <button onClick={handlePauseAndPlay}>
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button onClick={() => handleSkipTrack("forward")}>Forward</button>
      </div>
    </div>
  );
}

export default MusicPlayer;
