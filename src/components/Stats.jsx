
import { useEffect, useState, useRef } from "react";
import "../styles/stats-video.css";

/* ============================================================
   COUNTER
   ============================================================ */

function Counter({ end, duration = 1000 }) {
  const [count, setCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let animationFrame;
    let timeout;

    const startCounter = () => {
      const startTime = performance.now();

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const currentValue = Math.floor(progress * end);

        setCount(currentValue);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(end);
          setFinished(true);

          timeout = setTimeout(() => {
            setFinished(false);
            setCount(0);
            startCounter();
          }, 2000);
        }
      };

      animationFrame = requestAnimationFrame(animate);
    };

    startCounter();

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(timeout);
    };
  }, [end, duration]);

  return (
    <span
      className={`stats-counter ${
        finished ? "stats-counter-finished" : ""
      }`}
    >
      {count}
    </span>
  );
}

/* ============================================================
   STATS
   ============================================================ */

function Stats() {
  /* ==========================================================
     VIDEO SOUND CONTROL
     ========================================================== */

  const videoIframeRef = useRef(null);

  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [videoVolume, setVideoVolume] = useState(50);

  const sendVideoCommand = (func, args = []) => {
    const iframe = videoIframeRef.current;

    if (!iframe || !iframe.contentWindow) return;

    iframe.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func,
        args
      }),
      "https://www.youtube-nocookie.com"
    );
  };

  const handleVideoLoad = () => {
    sendVideoCommand("setVolume", [videoVolume]);
    sendVideoCommand("mute");
  };

  const handleToggleVideoSound = () => {
    if (isVideoMuted) {
      if (videoVolume === 0) {
        setVideoVolume(50);
        sendVideoCommand("setVolume", [50]);
      }

      sendVideoCommand("unMute");
      setIsVideoMuted(false);
    } else {
      sendVideoCommand("mute");
      setIsVideoMuted(true);
    }
  };

  const handleVideoVolumeChange = (e) => {
    const volume = Number(e.target.value);

    setVideoVolume(volume);
    sendVideoCommand("setVolume", [volume]);

    if (volume === 0) {
      sendVideoCommand("mute");
      setIsVideoMuted(true);
    } else {
      sendVideoCommand("unMute");
      setIsVideoMuted(false);
    }
  };

  /* ==========================================================
     RENDER
     ========================================================== */

  return (
    <section id="stats" className="stats section">

      <div
        className="container"
        data-aos="fade-up"
        data-aos-delay="100"
      >

        {/* CONTADORES */}

        <div className="row gy-4">

          <div className="col-lg-3 col-md-6 d-flex flex-column align-items-center">
            <i className="bi bi-emoji-smile"></i>

            <div className="stats-item">
              <Counter end={7} duration={1000} />
              <p>Formaciones Profesionales</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 d-flex flex-column align-items-center">
            <i className="bi bi-journal-richtext"></i>

            <div className="stats-item">
              <Counter end={15} duration={1000} />
              <p>Tecnologías Utilizadas</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 d-flex flex-column align-items-center">
            <i className="bi bi-headset"></i>

            <div className="stats-item">
              <Counter end={21} duration={1000} />
              <p>Años de Experiencia</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 d-flex flex-column align-items-center">
            <i className="bi bi-people"></i>

            <div className="stats-item">
              <Counter end={5} duration={1000} />
              <p>Sectores de Experiencia</p>
            </div>
          </div>

        </div>

        {/* VIDEO DE PRESENTACIÓN */}

        

      </div>

      <div className="container">

        <div className="stats-video">

          <iframe
            ref={videoIframeRef}
            onLoad={handleVideoLoad}
            src={`https://www.youtube-nocookie.com/embed/2fRCe8xXVLY?autoplay=1&mute=1&loop=1&playlist=2fRCe8xXVLY&controls=0&playsinline=1&rel=0&disablekb=1&fs=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
            title="Presentación profesional"
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen={false}
          ></iframe>

          {/* CONTROLES DE VOLUMEN AISLADOS */}

          <div className="stats-video-controls">

            <button
              type="button"
              className="stats-video-sound"
              onClick={handleToggleVideoSound}
              aria-label={
                isVideoMuted
                  ? "Activar sonido"
                  : "Silenciar video"
              }
              title={
                isVideoMuted
                  ? "Activar sonido"
                  : "Silenciar sonido"
              }
            >
              <i
                className={`bi ${
                  isVideoMuted || videoVolume === 0
                    ? "bi-volume-mute-fill"
                    : videoVolume < 50
                      ? "bi-volume-down-fill"
                      : "bi-volume-up-fill"
                }`}
              ></i>
            </button>

            <div className="stats-video-volume">

              <input
                type="range"
                className="stats-video-volume-slider"
                min="0"
                max="100"
                step="1"
                value={videoVolume}
                onChange={handleVideoVolumeChange}
                aria-label="Volumen del video"
                aria-valuetext={`${videoVolume}%`}
                style={{
                  "--volume-progress": `${videoVolume}%`
                }}
              />

              <span className="stats-video-volume-value">
                {videoVolume}%
              </span>

            </div>

          </div>

          </div>

        </div>

    </section>
  );
}

export default Stats;
