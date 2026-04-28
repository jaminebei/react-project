import React, { useRef, useEffect } from 'react'
import './videoplayer.css'

const VideoPlayer = ({ playState, setPlayState }) => {
  const player = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    console.log('playState changed:', playState);
    if (playState && videoRef.current) {
      videoRef.current.play();
    } else if (!playState && videoRef.current) {
      videoRef.current.pause();
    }
  }, [playState]);

  const closePlayer = (e) => {
    if (e.target === player.current) {
      setPlayState(false);
    }
  }

  return (
    <div className={`video-player ${playState ? '' : 'hide'}`} ref={player} onClick={closePlayer}>
      <video ref={videoRef} src="/school%20video.mp4" muted controls onError={(e) => console.error('Video error:', e)}></video>
    </div>
  )
}

export default VideoPlayer

