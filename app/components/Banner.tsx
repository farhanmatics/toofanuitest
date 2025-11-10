import Image from "next/image";

export default function Banner() {
  return (
    <section className="w-full py-8 sm:py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Game Card */}
        <div className="relative max-w-2xl mx-auto rounded-3xl overflow-hidden bg-linear-to-br from-pink-600 via-purple-600 to-purple-800 p-1 shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-[1.02]">
          {/* Card Content */}
          <div className="relative bg-linear-to-br from-purple-900 via-purple-950 to-black rounded-3xl overflow-hidden">
            {/* Background Image */}
            <div className="relative w-full aspect-4/3 sm:aspect-video">
              <Image
                src="/a3d48669-8705-4866-ade3-8924cd70d65a.jpg"
                alt="Featured Game"
                fill
                className="object-cover opacity-40"
                priority
                sizes="(max-width: 768px) 100vw, 896px"
              />
              
              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-linear-to-t from-purple-950 via-purple-900/50 to-transparent"></div>
              <div className="absolute inset-0 bg-linear-to-br from-pink-500/20 via-purple-600/30 to-transparent"></div>
            </div>

            {/* Game Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-8 md:p-12">
              {/* Hexagonal Background for Title */}
              <div className="relative mb-6 sm:mb-8">
                {/* Hexagon Shape with CSS */}
                <div className="relative">
                  <div className="bg-linear-to-br from-slate-800 via-slate-900 to-slate-950 rounded-2xl px-8 sm:px-12 md:px-16 py-6 sm:py-8 md:py-10 shadow-2xl border-4 border-purple-500/30 backdrop-blur-sm">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white text-center tracking-wider drop-shadow-2xl">
                      TOOFAN
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl font-bold text-purple-300 text-center mt-2 tracking-widest">
                      GAMING
                    </p>
                  </div>
                  
                  {/* Decorative Glow Effect */}
                  <div className="absolute inset-0 bg-purple-500/20 blur-2xl rounded-2xl -z-10"></div>
                </div>
              </div>

              {/* Subtitle */}
              <p className="text-base sm:text-lg md:text-xl text-purple-200 text-center mb-6 sm:mb-8 max-w-md px-4 drop-shadow-lg">
                Your Ultimate Gaming Portal
              </p>

              {/* Play Now Button */}
              <button className="group relative w-full max-w-md px-8 sm:px-12 py-4 sm:py-5 bg-transparent text-white font-black text-xl sm:text-2xl md:text-3xl rounded-2xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 border-4 border-white/50 hover:border-white uppercase tracking-wider backdrop-blur-sm">
                <span className="relative z-10 drop-shadow-lg">Play Now</span>
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

