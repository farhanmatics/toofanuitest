"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function Streaming() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            Live Streaming
          </h2>
          <p className="text-purple-200 text-sm sm:text-base md:text-lg max-w-2xl">
            Watch exciting gameplay and tournaments live
          </p>
        </div>

        {/* Video Container */}
        <div className="max-w-6xl mx-auto">
          <div 
            className="relative group rounded-xl overflow-hidden border-2 border-purple-700/50 hover:border-purple-500 transition-all duration-300 shadow-2xl hover:shadow-purple-500/30 cursor-pointer"
            onClick={() => router.push("/live")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                router.push("/live");
              }
            }}
          >
            {/* Video Element */}
            <video
              ref={videoRef}
              className="w-full h-auto aspect-video object-cover bg-purple-950"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/video-poster.jpg"
            >
              <source src="/toofanstreaming.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Click to Watch Overlay */}
            <div className="absolute inset-0 bg-purple-950/0 group-hover:bg-purple-950/30 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                <div className="bg-purple-600/90 backdrop-blur-sm rounded-full p-6 shadow-2xl">
                  <Play className="w-12 h-12 text-white fill-white" />
                </div>
              </div>
            </div>

            {/* Live Badge */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
              <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-white rounded-full animate-pulse"></div>
                <span className="text-white font-semibold text-xs sm:text-sm uppercase tracking-wide">
                  Live
                </span>
              </div>
            </div>

            {/* Video Controls Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-purple-950/95 via-purple-950/70 to-transparent p-4 sm:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 sm:gap-4">
                  {/* Play/Pause Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePlay();
                    }}
                    className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-600 hover:bg-purple-500 transition-colors duration-200"
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white" />
                    ) : (
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white ml-1" />
                    )}
                  </button>

                  {/* Mute/Unmute Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMute();
                    }}
                    className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-800/80 hover:bg-purple-700 transition-colors duration-200"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? (
                      <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    ) : (
                      <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    )}
                  </button>
                </div>

                {/* Viewer Count */}
                <div className="flex items-center gap-2 bg-purple-800/80 backdrop-blur-sm px-3 py-2 sm:px-4 sm:py-2 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-white font-medium text-xs sm:text-sm">
                    1.2K watching
                  </span>
                </div>
              </div>
            </div>

            {/* Gradient Overlay for depth */}
            <div className="absolute inset-0 bg-linear-to-t from-purple-950/20 to-transparent pointer-events-none"></div>
          </div>

          {/* Stream Info */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-purple-800/30 backdrop-blur-sm rounded-lg p-4 border border-purple-700/50">
              <h3 className="text-white font-semibold text-base sm:text-lg mb-1">
                Tournament Finals
              </h3>
              <p className="text-purple-200 text-xs sm:text-sm">
                Top players competing for glory
              </p>
            </div>
            <div className="bg-purple-800/30 backdrop-blur-sm rounded-lg p-4 border border-purple-700/50">
              <h3 className="text-white font-semibold text-base sm:text-lg mb-1">
                Schedule
              </h3>
              <p className="text-purple-200 text-xs sm:text-sm">
                Daily streams at 8 PM EST
              </p>
            </div>
            <div className="bg-purple-800/30 backdrop-blur-sm rounded-lg p-4 border border-purple-700/50 sm:col-span-2 lg:col-span-1">
              <h3 className="text-white font-semibold text-base sm:text-lg mb-1">
                Watch Live
              </h3>
              <p className="text-purple-200 text-xs sm:text-sm">
                Click the video to join the stream
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

