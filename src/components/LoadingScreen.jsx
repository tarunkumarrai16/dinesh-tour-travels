import { useEffect, useState } from "react";
import splashImg from "../assets/splashImg.png";
import "./LoadingScreen.css";

const SPLASH_DURATION = 2000;
const FADE_DURATION = 500;

function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setIsExiting(true), SPLASH_DURATION);
    const removeTimer = window.setTimeout(() => setIsVisible(false), SPLASH_DURATION + FADE_DURATION);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`loading-screen${isExiting ? " loading-screen--exit" : ""}`} aria-hidden="true">
      <div className="loading-screen__content">
        <div className="loading-screen__journey" aria-hidden="true">
          <span className="loading-screen__streak loading-screen__streak--one" />
          <span className="loading-screen__streak loading-screen__streak--two" />
          <img className="loading-screen__car" src={splashImg} alt="" />
        </div>
        <p className="loading-screen__brand">Dinesh Tour &amp; Travels</p>
        <p className="loading-screen__tagline">Your Journey, Our Responsibility.</p>
      </div>
    </div>
  );
}

export default LoadingScreen;