"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, User } from "lucide-react";
import Image from "next/image";

export default function LiveStreamPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-linear-to-b from-purple-950 via-purple-900 to-purple-950">
      {/* Header with Back Button */}
      <div className="sticky top-0 z-50 w-full bg-linear-to-r from-purple-950 via-purple-900 to-purple-950 border-b border-purple-700/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 sm:h-20">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 text-white hover:text-purple-300 transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-sm sm:text-base font-medium">Back to Home</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Live Stream
            </h1>
          </div>
          <p className="text-purple-200 text-base sm:text-lg">
            Watch live gameplay and interact with the community
          </p>
        </div>

        {/* Twitch Embed Container */}
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-xl overflow-hidden border-2 border-purple-700/50 shadow-2xl shadow-purple-500/20">
            {/* Twitch Iframe Embed */}
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src="https://player.twitch.tv/?channel=xzgroot&parent=localhost&parent=127.0.0.1&muted=true&autoplay=true"
                className="absolute top-0 left-0 w-full h-full"
                width="100%"
                height="100%"
                allowFullScreen
                scrolling="no"
                title="Twitch Live Stream"
                allow="autoplay; fullscreen"
                style={{ 
                  border: 'none',
                  visibility: 'visible',
                  display: 'block'
                }}
              />
            </div>

            {/* Top Overlay Header - Always Visible */}
            <div className="absolute top-0 left-0 right-0 z-20 bg-linear-to-b from-purple-950/95 via-purple-950/70 to-transparent p-4 sm:p-6 pointer-events-none">
              <div className="flex items-center justify-between pointer-events-auto">
                {/* Logo */}
                <div className="shrink-0">
                  <Image
                    src="/TOOFAN3.webp"
                    alt="TOOFAN Gaming"
                    width={100}
                    height={33}
                    className="h-6 w-auto sm:h-8 md:h-10 hover:scale-105 transition-transform duration-200"
                    priority
                  />
                </div>

                {/* Live Badge and User Icon */}
                <div className="flex items-center gap-3 sm:gap-4">
                  {/* Live Badge */}
                  <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-lg">
                    <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-white rounded-full animate-pulse"></div>
                    <span className="text-white font-semibold text-xs sm:text-sm uppercase tracking-wide">
                      Live
                    </span>
                  </div>

                  {/* User Profile Icon */}
                  <button 
                    className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-purple-800/50 hover:bg-purple-700/70 border-2 border-purple-500/50 transition-all duration-200 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50"
                    aria-label="User Profile"
                  >
                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Section (Optional) */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Stream Info */}
            <div className="lg:col-span-2 bg-purple-800/30 backdrop-blur-sm rounded-lg p-6 border border-purple-700/50">
              <h2 className="text-white font-semibold text-xl sm:text-2xl mb-4">
                About the Stream
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 bg-purple-400 rounded-full shrink-0"></div>
                  <div>
                    <h3 className="text-white font-medium">Channel: xzgroot</h3>
                    <p className="text-purple-200 text-sm mt-1">
                      Live gaming content and tournament streams
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 bg-purple-400 rounded-full shrink-0"></div>
                  <div>
                    <h3 className="text-white font-medium">Live Now</h3>
                    <p className="text-purple-200 text-sm mt-1">
                      Stream starts automatically when live
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 bg-purple-400 rounded-full shrink-0"></div>
                  <div>
                    <h3 className="text-white font-medium">Interactive</h3>
                    <p className="text-purple-200 text-sm mt-1">
                      Use controls to adjust volume and quality
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-purple-800/30 backdrop-blur-sm rounded-lg p-6 border border-purple-700/50">
              <h2 className="text-white font-semibold text-xl mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <a
                  href="https://www.twitch.tv/xzgroot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-purple-600 hover:bg-purple-500 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 text-center"
                >
                  Open on Twitch
                </a>
                <button
                  onClick={() => router.push("/")}
                  className="block w-full bg-purple-800/80 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 text-center"
                >
                  Browse Games
                </button>
              </div>
            </div>
          </div>

          {/* Live Stream Information */}
          <div className="mt-6 sm:mt-8 bg-purple-800/30 backdrop-blur-sm rounded-lg p-6 border border-purple-700/50">
            <h2 className="text-white font-semibold text-lg sm:text-xl mb-4">Live Stream</h2>
            <p className="text-purple-200 text-sm sm:text-base">
              Watching xzgroot's live stream. The stream will autoplay muted when live - use player controls to adjust settings.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

