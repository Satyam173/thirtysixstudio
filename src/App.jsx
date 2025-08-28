import "./index.css";
import React, { useEffect, useRef, useState } from "react";
import Canvas from "./Canvas";
import data from "./data";
import gsap from "gsap";
import { Circ, Expo } from "gsap/all";
import LocomotiveScroll from "locomotive-scroll";

function App() {
  const [showCanvas, setShowCanvas] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const headingRef = useRef(null);
  const growingSpan = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll();
    
    // Auto-play music when component mounts
    if (audioRef.current) {
      const playAudio = () => {
        audioRef.current.play()
          .then(() => {
            console.log("Audio is playing");
            setIsPlaying(true);
          })
          .catch(error => {
            console.log("Auto-play was prevented:", error);
            setIsPlaying(false);
          });
      };
      playAudio();
      
      const handleUserInteraction = () => {
        if (!isPlaying) {
          playAudio();
          document.removeEventListener('click', handleUserInteraction);
          document.removeEventListener('keydown', handleUserInteraction);
        }
      };
      
      document.addEventListener('click', handleUserInteraction);
      document.addEventListener('keydown', handleUserInteraction);
    }
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      setShowCanvas((prevShowCanvas) => {
        if (!prevShowCanvas) {
          gsap.set(growingSpan.current, {
            top: e.clientY,
            left: e.clientX,
          });

          gsap.to("body", {
            color: "#000",
            backgroundColor: "#fd2c2a",
            duration: 1.2,
            ease: "power2.inOut",
          });

          gsap.to(growingSpan.current, {
            scale: 1000,
            duration: 2,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(growingSpan.current, {
                scale: 0,
                clearProps: "all",
              });
            },
          });
        } else {
          gsap.to("body", {
            color: "#fff",
            backgroundColor: "#000",
            duration: 1.2,
            ease: "power2.inOut",
          });
        }

        return !prevShowCanvas;
      });
    };

    const headingElement = headingRef.current;
    headingElement.addEventListener("click", handleClick);

    return () => headingElement.removeEventListener("click", handleClick);
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(error => {
          console.log("Audio play failed:", error);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      <span className="growing block rounded-full fixed top-[-20px] left-[-20px] w-5 h-5" ref={growingSpan}></span>
      <audio 
        ref={audioRef} 
        loop
        src="https://thirtysixstudio.com/audio/world2.mp3" 
      />
      
      {/* Music toggle button */}
      <button 
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-black/80 backdrop-blur-sm text-white hover:bg-black transition-all duration-300 border border-white/10"
        aria-label={isPlaying ? "Mute music" : "Play music"}
      >
        {isPlaying ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.972 7.972 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        )}
      </button>
      
      <div className="w-full relative min-h-screen font-['Helvetica_Now_Display']">
         {showCanvas &&
          data[0].map((canvasdets, index) => <Canvas key={index} details={canvasdets} />)}
        <div className="w-full relative z-[1] h-screen text-white ">
          <nav className="top-0 left-0 w-full p-8 flex justify-between z-50">
            <div className="brand text-xl font-regular">thirtysixstudios</div>
            <div className="links flex gap-10">
              {["What we do", "Who we are", "How we give back", "Talk to us"].map((link, index) => (
                <a
                  key={index}
                  href={`#${link.toLowerCase()}`}
                  className="text-md hover:text-gray-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </nav>
          <div className="textcontainer px-[20%]">
            <div className="text w-[40%] ">
              <h3 className="text-lg leading-[1.3]">
                At ThirtySixstudio, we build immersive digital experiences for
                brands with a purpose.
              </h3>
              <p className="text-xs w-[90%] mt-10 font-thin">
                We're a boutique production studio focused on design, animation,
                and technology, constantly rethinking what digital craft can do
                for present-day ads and campaigns.
              </p>
              <p className="text-xs mt-10">Scroll</p>
            </div>
          </div>
          <div className="w-full overflow-x-hidden">
            <div className="w-full absolute bottom-0 left-0">
              <h1 ref={headingRef} className="text-[10rem] font-normal tracking-tight">
                Thirtysixstudios
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full relative h-screen text-white mt-32 px-10">
        {showCanvas &&
          data[1].map((canvasdets, index) => <Canvas key={index} details={canvasdets} />)}
        <h1 className="text-6xl">About the brand</h1>
        <p className="text-3xl leading-[1.2] w-[80%] mt-10 font-thin tracking-tight">
          We provide you with captivating design,interactive animations,reliable
          code,and immaculate project coordination. Whether you need a campaign
          built from scratchor assistance at a specific phase, we’ve got you
          covered.
        </p>
        <img
          className="w-[80%] mt-10"
          src="https://directus.funkhaus.io/assets/b3b5697d-95a0-4af5-ba59-b1d423411b1c?withoutEnlargement=true&fit=outside&width=1400&height=1400"
          alt=""
        />
      </div>
    </>
  );
}

export default App;