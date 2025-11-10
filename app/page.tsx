import Header from "./components/Header";
import Banner from "./components/Banner";
import Streaming from "./components/Streaming";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-purple-950 via-purple-900 to-purple-950">
      <Header />
      <main className="w-full">
        <Banner />
        
        {/* Additional Content Section */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Featured Games
              </h2>
              <p className="text-purple-200 text-sm sm:text-base md:text-lg max-w-2xl">
                Discover the most exciting games in our portal
              </p>
            </div>
          </div>
          
          {/* Horizontal Slider */}
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8">
              <div className="flex gap-4 sm:gap-6 pb-4 min-w-min">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                  <div 
                    key={item}
                    className="flex-none w-[280px] sm:w-[320px] md:w-[360px] bg-purple-800/30 backdrop-blur-sm rounded-lg p-6 border border-purple-700/50 hover:border-purple-500 hover:bg-purple-800/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/30"
                  >
                    <div className="aspect-video bg-purple-900/50 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                      <span className="text-purple-400 text-4xl font-bold">{item}</span>
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-2">Game Title {item}</h3>
                    <p className="text-purple-200 text-sm mb-4">
                      Exciting gaming experience awaits you
                    </p>
                    <button className="w-full bg-purple-600 hover:bg-purple-500 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                      Play Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Gradient Fade Effects on Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-linear-to-r from-purple-950 to-transparent pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-linear-to-l from-purple-950 to-transparent pointer-events-none"></div>
          </div>
          
          {/* Scroll Hint */}
          <div className="text-center mt-6 sm:mt-8">
            <p className="text-purple-300 text-xs sm:text-sm">
              ← Scroll to explore more games →
            </p>
          </div>
        </section>

        {/* Streaming Section */}
        <Streaming />
      </main>
    </div>
  );
}
