import { Scan } from 'lucide-react';

interface LandingPageProps {
  onLaunch: () => void;
}

function LandingPage({ onLaunch }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="mb-8 sm:mb-12 animate-float">
          <Scan className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto mb-6 text-cyan-400 drop-shadow-[0_0_25px_rgba(6,182,212,0.5)]" />
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight animate-float-delayed">
          <span className="block mb-2 sm:mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            See beyond illusions.
          </span>
          <span className="block text-2xl sm:text-4xl lg:text-5xl text-gray-300">
            Detect what's real.
          </span>
        </h1>

        <p className="text-base sm:text-lg lg:text-xl text-gray-400 mb-10 sm:mb-12 lg:mb-16 animate-float max-w-2xl mx-auto px-4">
          Advanced AI-powered deepfake detection technology to protect truth in the digital age
        </p>

        <button
          onClick={onLaunch}
          className="group relative px-8 sm:px-12 lg:px-16 py-4 sm:py-5 lg:py-6 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-base sm:text-lg lg:text-xl font-semibold rounded-full transition-all duration-300 transform sm:hover:scale-105 sm:hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] animate-float-slow"
        >
          <span className="flex items-center gap-3">
            <Scan className="w-5 h-5 sm:w-6 sm:h-6" />
            Launch AI Scan
          </span>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
        </button>
      </div>

      <div className="absolute bottom-6 sm:bottom-8 right-6 sm:right-10 text-gray-500 text-xs sm:text-sm animate-float-delayed">
        @San
      </div>
    </div>
  );
}

export default LandingPage;
